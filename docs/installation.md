# Installation

## Requirements

| | Minimum |
|---|---|
| Compiler | GCC 12 (`std::expected`) |
| Qt | 6.2 |
| CMake | 3.22 |
| Kernel | 5.15 recommended. Information that the kernel does not provide is marked as unavailable |
| Init system | systemd, or another one with D-Bus and polkit |

| Distribution | Status |
|---|---|
| Debian 12 and 13, Ubuntu 22.04 and 24.04, Fedora, Rocky Linux 9 | Installation, use and removal are tested in containers |
| Linux Mint 21 and 22, Red Hat Enterprise Linux 9, AlmaLinux 9 | Same packages as a tested distribution |
| Gentoo | Supported by the scripts, long compilation of Qt |

On Enterprise Linux, the script enables CRB (CodeReady Builder) and EPEL, which contain Qt 6.

## Install

```sh
scripts/install.sh
```

| Option | Effect |
|---|---|
| `--prefix DIR` | Another directory than `/usr/local` |
| `--deps-only` | Only the packages, to develop the program |
| `--no-deps` | No package |
| `--with-tests` | Runs the tests before the installation |
| `--yes` | No question |
| `--dry-run` | Shows the commands without running them |
| `--detect` | Shows the detected system, then exits |

Do not start the script with `sudo`: it asks for the rights when it needs them, and builds
with your account.

## Installed files

| File | Role |
|---|---|
| `PREFIX/bin/linux-kernel-explorer`, `PREFIX/bin/lke-cli` | Programs |
| `PREFIX/libexec/lke-helperd` | Privileged helper |
| `PREFIX/share/linux-kernel-explorer/` | Copy of the uninstallation script |
| `PREFIX/share/applications`, `PREFIX/share/icons` | Menu entry and icons |
| `/usr/share/dbus-1/`, `/usr/share/polkit-1/actions/` | D-Bus service and polkit actions |
| `/etc/systemd/system/lke-helperd.service` | Sandbox of the helper, not enabled at boot |
| `/var/lib/linux-kernel-explorer-install/journal` | What the installation did |

Files created by the use of the program:

| File | Content |
|---|---|
| `/var/lib/linux-kernel-explorer/journal/` | History of the kernel settings |
| `/etc/sysctl.d/99-zz-linux-kernel-explorer.conf` | Persistent sysctl settings |
| `/etc/tmpfiles.d/linux-kernel-explorer.conf` | Persistent settings of `/sys` |
| `~/.config/linux-kernel-explorer/`, `~/.local/share/linux-kernel-explorer/` | Preferences and metrics history |

## Uninstall

```sh
scripts/uninstall.sh      # or PREFIX/share/linux-kernel-explorer/uninstall.sh
```

The script restores the kernel settings changed by the program, then removes the recorded
files, the packages that the installation added, and the repositories that it enabled. A
package that was present before is kept.

| Option | Effect |
|---|---|
| `--keep-settings` | Keeps the kernel settings and their history |
| `--keep-packages` | Keeps the added packages |
| `--yes`, `--dry-run` | As for the installation |

## Problems

| Symptom | Cause and solution |
|---|---|
| "Administrator rights are required" in a terminal | No polkit agent runs, for example over SSH. Use `sudo lke-cli ...` |
| Empty eBPF or ftrace information | It needs an authorization. The kernel can also be locked by Secure Boot (`lockdown`) |
| No pressure information | Start the kernel with `psi=1` |
| No GPU utilization | The driver does not publish it in sysfs |
| A persistent setting is not applied at boot | Another file with a later name sets it. Run `systemd-analyze cat-config sysctl.d` |
| The computer is unstable after a change | Reboot if the change was not persistent, or `sudo PREFIX/libexec/lke-helperd --revert-all` |
