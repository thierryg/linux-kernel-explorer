#!/usr/bin/env bash
# Undoes the actions of install.sh, which are recorded in a journal, and the kernel
# settings that the program changed.
set -Eeuo pipefail

SCRIPT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
# shellcheck source=scripts/lib/common.sh
source "$SCRIPT_DIR/lib/common.sh"

usage() {
    cat <<'TEXT'
Usage: uninstall.sh [options]

Options:
  --keep-settings   Keep the kernel settings changed by the program, and their history
  --keep-packages   Keep the packages added by the installation
  --yes             Do not ask for a confirmation
  --dry-run         Show the commands without running them
  --help            Show this help
TEXT
}

readonly DATA_DIR="${LKE_DATA:-/var/lib/linux-kernel-explorer}"
KEEP_PACKAGES=0
KEEP_SETTINGS=0

parse_arguments() {
    while (($#)); do
        case "$1" in
            --keep-settings) KEEP_SETTINGS=1 ;;
            --keep-packages) KEEP_PACKAGES=1 ;;
            --yes | -y) ASSUME_YES=1 ;;
            --dry-run) DRY_RUN=1 ;;
            --help | -h)
                usage
                exit 0 ;;
            *) die "Unknown option: $1 (see --help)" ;;
        esac
        shift
    done
}

# is_safe_path PATH PREFIX: the journal must not lead outside of the prefix. The
# system services only read fixed directories, so these files are listed here.
is_safe_path() {
    [[ "$1" != *"/../"* && "$1" != *"/.." ]] || return 1
    case "$1" in
        "$2"/* | \
            /etc/systemd/system/lke-helperd.service | \
            /etc/portage/package.use/linux-kernel-explorer | \
            /usr/share/dbus-1/system.d/io.github.thierryg.LinuxKernelExplorer1.conf | \
            /usr/share/dbus-1/system-services/io.github.thierryg.LinuxKernelExplorer1.service | \
            /usr/share/polkit-1/actions/io.github.thierryg.linuxkernelexplorer.policy) return 0 ;;
        *) return 1 ;;
    esac
}

stop_program() {
    local prefix="$1" pid
    while IFS= read -r pid; do
        # Only this installation is concerned, not a development build.
        if [[ "$(readlink "/proc/$pid/exe" 2>/dev/null)" == "$prefix/bin/linux-kernel-explorer"* ]]; then
            info "Stopping Linux Kernel Explorer"
            run kill "$pid" || true
        fi
    done < <(pgrep -u "$(id -u)" -f "^$prefix/bin/linux-kernel-explorer" 2>/dev/null || true)
}

remove_files() {
    local prefix="$1" file directory
    info "Removing the files"
    while IFS= read -r file; do
        if ! is_safe_path "$file" "$prefix"; then
            warn "Ignoring an unexpected path: $file"
            continue
        fi
        [[ -e "$file" || -L "$file" ]] && run "${SUDO[@]}" rm -f -- "$file"
        # Only the directories named after the application are ours.
        directory="$(dirname -- "$file")"
        while [[ "$directory" == *"/linux-kernel-explorer"* ]]; do
            run "${SUDO[@]}" rmdir -- "$directory" 2>/dev/null || break
            directory="$(dirname -- "$directory")"
        done
    done < <(recorded file)
    if ! compgen -G "$prefix/share/applications/*.desktop" >/dev/null; then
        # The cache was created by the installation and nothing uses it anymore.
        run "${SUDO[@]}" rm -f -- "$prefix/share/applications/mimeinfo.cache"
    elif command -v update-desktop-database >/dev/null; then
        run "${SUDO[@]}" update-desktop-database -q "$prefix/share/applications" 2>/dev/null || true
    fi
}

# The helper knows what it changed: it restores the values and deletes its files in
# /etc/sysctl.d and /etc/tmpfiles.d. This happens before the removal of the program.
restore_settings() {
    local helper="$1/libexec/lke-helperd"
    if [[ "$KEEP_SETTINGS" == 0 && -d "$DATA_DIR" ]] &&
        ! ask "Restore the kernel settings that the program changed, and delete their history?" y; then
        KEEP_SETTINGS=1
    fi
    if [[ "$INIT_SYSTEM" == systemd && "$INIT_RUNNING" == 1 ]]; then
        as_root systemctl stop lke-helperd.service 2>/dev/null || true
    fi
    if [[ "$KEEP_SETTINGS" == 1 ]]; then
        info "Keeping the kernel settings (files *linux-kernel-explorer.conf in /etc)"
        return 0
    fi
    if [[ -x "$helper" ]]; then
        info "Restoring the kernel settings"
        if ! as_root "$helper" --revert-all; then
            warn "Some settings could not be restored. Their history is kept in $DATA_DIR."
            return 0
        fi
    fi
    as_root rm -rf -- "$DATA_DIR"
}

remove_recorded_packages() {
    local -a packages=() installed=()
    local package
    mapfile -t packages < <(recorded package)
    ((${#packages[@]})) || return 0
    if [[ "$KEEP_PACKAGES" == 1 ]]; then
        info "Keeping the ${#packages[@]} packages added by the installation"
        return 0
    fi
    mapfile -t installed < <(LC_ALL=C comm -12 <(printf '%s\n' "${packages[@]}" | LC_ALL=C sort -u) \
        <(list_installed_packages))
    ((${#installed[@]})) || return 0
    info "Packages added by the installation:"
    for package in "${installed[@]}"; do
        detail "$package"
    done
    if ask "Remove these ${#installed[@]} packages?" y; then
        remove_packages "${installed[@]}" ||
            warn "The packages were kept, because other software uses them."
    fi
}

disable_repositories() {
    local repository
    while IFS= read -r repository; do
        info "Disabling the $repository repository"
        as_root dnf config-manager --set-disabled "$repository" || true
    done < <(recorded repository)
}

remove_preferences() {
    run rm -rf -- "${XDG_CONFIG_HOME:-$HOME/.config}/$APP_ID" "${XDG_DATA_HOME:-$HOME/.local/share}/$APP_ID"
}

main() {
    parse_arguments "$@"
    detect_distribution
    detect_init
    setup_privileges
    set_journal
    [[ -r "$JOURNAL" ]] || die "No installation was found (missing journal: $JOURNAL)."
    local prefix
    prefix="$(recorded prefix | tail -n 1)"
    if [[ -n "$prefix" ]]; then
        info "Removing Linux Kernel Explorer from $prefix"
    else
        info "Undoing an incomplete installation"
        prefix=/nonexistent
    fi
    ask "Continue?" y || die "Cancelled."

    stop_program "$prefix"
    restore_settings "$prefix"
    remove_recorded_packages
    disable_repositories
    remove_files "$prefix"
    remove_preferences
    if [[ "$INIT_SYSTEM" == systemd && "$INIT_RUNNING" == 1 ]]; then
        as_root systemctl daemon-reload
    fi
    reload_bus
    run "${SUDO[@]}" rm -f -- "$JOURNAL"
    run "${SUDO[@]}" rmdir -- "$STATE_DIR" 2>/dev/null || true
    info "Linux Kernel Explorer was removed."
}

main "$@"
exit 0
