# Linux Kernel Explorer

<img src="data/icons/linux-kernel-explorer.png" alt="Tux" width="96" align="right">

A dashboard to **observe, understand, analyze and tune** the running Linux kernel. It is
written for system, real-time, security and performance engineers, and for players who want
to know what limits their computer.

![Map of the kernel](docs/images/overview.png)

## What it does

| Page | Content |
|---|---|
| **Overview** | Live map of 36 kernel bricks, from the system calls to the hardware |
| **System audit** | Measured problems, proposed settings, applied in one reversible operation, persistent if you want |
| **Bottlenecks** | USE matrix (utilization, saturation, errors), limiting factor (GPU, one thread, all cores, memory, disk, heat), readiness for games, low latency, real time or servers |
| **Performance** | Charts of the CPU, memory, disks, network, GPU, pressure and temperatures, live or over several days |
| **Processes** | Activity, context switches, scheduling delays, policy, affinity, memory areas (`smaps`, `pmap`), address translation |
| **Scheduler** | Run queues, interrupts, advice, and a **benchmark that compares the process and I/O schedulers on your hardware** |
| **Memory** | Physical memory, zones, fragmentation, slabs, VSS, RSS, PSS and USS of each process |
| **Tuning** | sysctl configurator: 130 explained parameters, all the others, 8 profiles, history and rollback |
| **Hardware** | Detailed inventory (like `lshw`), by component or by kernel module |
| **Devices** | Driver of each node of `/dev`, and the udev rules that apply |
| **Modules** | Parameters, dependency graph, loading and unloading |
| **Explorer** | `/proc` and `/sys` in two tabs, with an explanation of each file and the changes highlighted. The links of `/sys/class` can be followed |
| **Kernel log** | Live messages, previous boots, search language, recognized problems |
| **Tracing** | ftrace, and the loaded eBPF programs with their maps and attachments |
| **Security** | SELinux, AppArmor, Smack, TOMOYO, Yama, Landlock and others, hardening, CPU vulnerabilities, kernel options |

The interface exists in English, French, German, Dutch, Spanish, Italian, Portuguese,
Indonesian, Traditional Chinese, Japanese, Russian and Korean. The long explanations of the
parameters and of the files are in English.

## Safety

- The program runs with **your** rights and only reads, until you decide to change something.
- A small helper does the privileged operations. D-Bus starts it on demand, **polkit** asks
  for the password, and it exits after one minute.
- Before a change, you see the present value, the new value and the risk. The values are
  validated, recorded, verified, and can be undone.
- Settings that make the kernel run a program as root are always refused.

Tuning can still make a computer unstable. Try a setting without persistence first: a
reboot removes it.

## Installation

Debian 12, Ubuntu 22.04, Linux Mint 21, Fedora, Red Hat Enterprise Linux 9 (and rebuilds),
Gentoo, or later:

```sh
git clone https://github.com/thierryg/linux-kernel-explorer.git
cd linux-kernel-explorer
scripts/install.sh
```

The script detects the distribution and the desktop, installs the missing packages, builds
and installs the program. To undo everything it did, including the kernel settings:

```sh
scripts/uninstall.sh
```

See [docs/installation.md](docs/installation.md) for the options.

## Command line

`lke-cli` gives the same functions in a terminal or over SSH.

```sh
lke-cli overview                        # map of the kernel
lke-cli analyze                         # bottlenecks, exit code 2 for a critical one
lke-cli audit realtime                  # what can be optimized for real time
lke-cli log 'level<=warn -audit'        # search in the kernel log
lke-cli explain /proc/buddyinfo         # what is this file?
lke-cli bench-io /home gaming           # compare the I/O schedulers of a disk
lke-cli sysctl vm.swappiness=10         # until the next reboot
lke-cli --persistent sysctl vm.swappiness=10
lke-cli history                         # then: lke-cli rollback ID
```

## Development

```sh
make            # build
make test       # unit, interface and script tests
make help       # every target
```

| Document | Content |
|---|---|
| [docs/architecture.md](docs/architecture.md) ([PDF](docs/architecture.pdf)) | Design, object and sequence diagrams, decisions |
| [docs/development.md](docs/development.md) | Build, tests, conventions, translations |
| [docs/dbus-api.md](docs/dbus-api.md) | Requests of the privileged helper |
| [docs/installation.md](docs/installation.md) | Distributions, installed files, problems |
| [SECURITY.md](SECURITY.md) | Security model and reports |

## License

[MIT](LICENSE). Tux was drawn by Larry Ewing with The GIMP: see [THIRD-PARTY.md](THIRD-PARTY.md).
