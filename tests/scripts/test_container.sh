#!/usr/bin/env bash
# Installs, uses and removes Linux Kernel Explorer as root in a disposable container.
# The container cannot change the settings of the computer: its /proc/sys and /sys are
# read-only, except for its own network parameters.
#
# Usage: tests/scripts/test_container.sh IMAGE [install.sh options...]
# The variable CPUS limits the processors, for example CPUS=0-3.
set -Eeuo pipefail

if [[ "${1:-}" != --inside ]]; then
    IMAGE="${1:?Usage: $0 IMAGE [install.sh options]}"
    shift
    cd "$(dirname "$0")/../.."
    # The sources are sent through a pipe: the Docker service cannot always read the file
    # system of the user (sshfs, NFS).
    tar -c --exclude=.git --exclude='./build*' --exclude=./docs --exclude=__pycache__ . |
        docker run --rm -i ${CPUS:+--cpuset-cpus "$CPUS"} "$IMAGE" bash -c '
                command -v tar >/dev/null || dnf install -y -q tar >/dev/null
                mkdir /work && tar -x -C /work && cd /work &&
                exec bash tests/scripts/test_container.sh --inside "$@"' _ "$@"
    exit
fi
shift
# shellcheck source=scripts/lib/common.sh
source scripts/lib/common.sh
trap 'printf "FAIL line %s\n" "$LINENO"; tail -n 25 /tmp/install.log /tmp/service.log 2>/dev/null' ERR

ok() { printf 'ok   %s\n' "$*"; }
inventory() { # Files outside of the package manager.
    find /usr/local /etc /usr/share/polkit-1/actions /usr/share/dbus-1 /var/lib /run /root \
        \( -iname '*linux*kernel*explorer*' -o -name 'lke-*' \) 2>/dev/null | sort
}

detect_distribution
if [[ "$DISTRO_FAMILY" == gentoo && ! -d /var/db/repos/gentoo/dev-vcs ]]; then
    # The images have no package tree. Binary packages avoid hours of compilation.
    emerge-webrsync -q >/dev/null 2>&1
    getuto >/dev/null 2>&1 || true
    # Portage cannot create its namespaces in a container.
    export FEATURES="getbinpkg -ipc-sandbox -network-sandbox -pid-sandbox -mount-sandbox -sandbox -usersandbox"
fi
if [[ "$DISTRO_FAMILY" == fedora ]]; then
    # The default bus of Fedora only works with systemd, and its image has no su.
    dnf install -y -q dbus-daemon dbus-tools util-linux >/dev/null 2>&1
fi
PACKAGES_BEFORE="$(list_installed_packages)"
scripts/install.sh --yes "$@" >/tmp/install.log 2>&1 </dev/null
grep '^Warning' /tmp/install.log || true
ok "installation on $DISTRO_NAME"

mkdir -p /run/dbus
dbus-uuidgen --ensure
[[ -S /run/dbus/system_bus_socket ]] || dbus-daemon --system --fork
for polkitd in /usr/lib/polkit-1/polkitd /usr/libexec/polkitd /usr/libexec/polkit-1/polkitd; do
    if [[ -x "$polkitd" ]]; then
        "$polkitd" --no-debug >/tmp/polkit.log 2>&1 &
        break
    fi
done
/usr/local/libexec/lke-helperd >/tmp/service.log 2>&1 &
SERVICE=$!
for command in overview "readiness realtime" "audit server" top memory hardware modules security "explain /proc/meminfo"; do
    # shellcheck disable=SC2086
    /usr/local/bin/lke-cli $command >/tmp/cli.log 2>&1 || { echo "FAIL lke-cli $command"; cat /tmp/cli.log; exit 1; }
done
ok "the commands work"

send() { # send REQUEST ARGUMENTS: as a program of the current user
    dbus-send --system --print-reply --dest=io.github.thierryg.LinuxKernelExplorer1 /io/github/thierryg/LinuxKernelExplorer1 \
        io.github.thierryg.LinuxKernelExplorer1.Execute "string:$1" "string:$2"
}
sleep 1
send tuning.history '{}' >/tmp/bus.log 2>&1 || { cat /tmp/bus.log /tmp/service.log; exit 1; }
ok "the helper answers root on the system bus"
useradd -m alice
export -f send
if su alice -s /bin/bash -c "$(declare -f send); send tuning.apply '{\"changes\":[{\"target\":\"vm.swappiness\",\"value\":\"10\"}]}'" >/tmp/denied 2>&1; then
    echo "FAIL a regular user changed a setting without a password"
    exit 1
fi
grep -q 'Administrator rights are required' /tmp/denied || { cat /tmp/denied; exit 1; }
ok "a regular user cannot change a setting without a password"

for language in en fr ja; do
    status=0
    mkdir -p "$HOME/.config/linux-kernel-explorer"
    printf '[General]\nlanguage=%s\n' "$language" >"$HOME/.config/linux-kernel-explorer/linux-kernel-explorer.conf"
    QT_QPA_PLATFORM=offscreen timeout 4 /usr/local/bin/linux-kernel-explorer >/tmp/gui.log 2>&1 || status=$?
    [[ "$status" == 124 ]] || { cat /tmp/gui.log; exit 1; }
done
ok "the interface starts"

kill "$SERVICE"
wait "$SERVICE" || true
/usr/local/share/linux-kernel-explorer/uninstall.sh --yes >/tmp/uninstall.log 2>&1 </dev/null ||
    { cat /tmp/uninstall.log; exit 1; }
grep '^Warning' /tmp/uninstall.log || true
[[ -z "$(inventory)" ]] || { inventory; exit 1; }
ok "nothing remains after the removal"
DIFFERENCE="$(LC_ALL=C comm -3 <(printf '%s\n' "$PACKAGES_BEFORE") <(list_installed_packages))"
# Without an init system, polkit brings systemd, which cannot be removed.
KEPT="$(sed -n 's/^Warning: Kept, because the system needs them now: //p' /tmp/uninstall.log | tr ' ' '\n')"
if [[ -n "$KEPT" ]]; then
    DIFFERENCE="$(tr -d '\t' <<<"$DIFFERENCE" | sed 's/:.*//' | grep -vxF -- "$KEPT" || true)"
fi
[[ -z "$DIFFERENCE" ]] || { tail -n 25 /tmp/uninstall.log; printf 'Packages that differ:\n%s\n' "$DIFFERENCE" | head -n 20; exit 1; }
ok "the packages are the same as before"
