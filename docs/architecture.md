# Linux Kernel Explorer: Architecture

This document describes how Linux Kernel Explorer 1.0 is built, and why. It is written for the people who maintain the program, review its security or add a feature. The user documentation is in `README.md` and `docs/installation.md`.

- **Program**: observes, analyzes and tunes the running Linux kernel.
- **Language**: C++23, Qt 6.2 or later, CMake 3.22 or later.
- **Systems**: Debian, Ubuntu, Linux Mint, Fedora, Red Hat Enterprise Linux and its rebuilds, Gentoo.
- **License**: MIT.

## 1. Goals and constraints

### 1.1 What the program must do

| Goal | Consequence for the design |
|---|---|
| Show every subsystem of the kernel | One map of 36 bricks, described as data. Each brick has its own inspection function |
| Find what limits the computer | Rules evaluated on a window of samples, never on one instant |
| Serve games, low latency, real time and servers | The workload is a parameter of the audit, of the readiness checks and of the benchmarks |
| Change the behavior of the kernel | Validated transactions with a journal and a rollback |
| Teach | Each file of `/proc` and `/sys` and each parameter has an explanation in the interface |
| Work on every supported distribution | Only stable kernel interfaces, few dependencies, optional features are detected |

### 1.2 Security constraints

Two rules come before every feature:

1. **The graphical program never runs entirely as root.** Only a small helper has privileges, and only while it answers requests.
2. **The program is read-only until the user decides otherwise.** Changing a sysctl, the scheduler or a module needs an explicit authorization, a validation of the values, and an entry in the journal.

### 1.3 Quality constraints

- An expected failure is a value, not an exception: a missing file in `/proc` is a normal situation, because it depends on the version and on the configuration of the kernel.
- The observer must not disturb what it observes. The interface uses about 2 to 6 % of one CPU at the default interval of one second on the development computer, according to the page.
- The domain is testable without root, without a display and without a specific computer.

## 2. Context

```mermaid
flowchart LR
  user([User])
  subgraph desktop ["User session"]
    gui["linux-kernel-explorer<br/>graphical interface"]
    cli["lke-cli<br/>command line"]
  end
  subgraph system ["System services, root"]
    polkit["polkit"]
    helper["lke-helperd<br/>started on demand"]
  end
  subgraph kernel ["Linux kernel"]
    proc["/proc, /sys, /dev/kmsg"]
    root["/proc/sys, tracefs,<br/>bpf(), modprobe"]
  end
  history[(history.sqlite)]
  journal[(Journal and<br/>persistent settings)]
  user --> gui
  user --> cli
  gui -->|reads| proc
  cli -->|reads| proc
  gui --> history
  gui -->|D-Bus| helper
  cli -->|D-Bus| helper
  helper -->|is the caller allowed?| polkit
  helper -->|reads and writes| root
  helper --> journal
```

*Figure 1. The three programs and what they talk to.*

| Program | Rights | Role |
|---|---|---|
| `linux-kernel-explorer` | Those of the user | Graphical interface |
| `lke-cli` | Those of the user, or root with `sudo` | Same functions for terminals, scripts and servers without a display |
| `lke-helperd` | root, with a reduced set of capabilities | Protected reads, kernel settings, modules, ftrace, eBPF inventory |

The helper is not a permanent service. D-Bus starts it at the first request, and it exits after 60 seconds without a request.

## 3. Hexagonal architecture

The domain contains the knowledge about the kernel. It does not know Qt Widgets, D-Bus, polkit or the real file system: it only knows **ports**, which are abstract classes. The adapters implement the ports.

```mermaid
flowchart TB
  subgraph driving ["Driving side"]
    pages["gui: pages and dialogs"]
    command["cli: commands"]
    bus["helper: BusService"]
  end
  subgraph domain ["Domain: lke_core library, no graphics"]
    analyze["analyze<br/>bottlenecks, audit, readiness, benchmarks"]
    collect["collect<br/>metrics, processes, hardware, modules, log"]
    tuning["tuning<br/>catalog, transactions, persistence"]
    ports["core<br/>IFileSystem, IProcessRunner, Result"]
  end
  subgraph driven ["Driven side"]
    host["HostFileSystem"]
    runner["SystemProcessRunner"]
    task["LinuxTaskControl"]
    client["DbusClient"]
  end
  pages --> analyze
  command --> analyze
  bus --> tuning
  analyze --> collect
  analyze --> tuning
  collect --> ports
  tuning --> ports
  ports -.-> host
  ports -.-> runner
  tuning -.-> task
  pages --> client
  client -.->|D-Bus| bus
```

*Figure 2. Dependencies between the modules. A dashed arrow is an implementation chosen at the start of the program.*

### 3.1 Source directories

| Directory | CMake target | Content | May depend on |
|---|---|---|---|
| `src/core` | `lke_core` | Errors, text parsing, ports for files and programs | Qt Core |
| `src/collect` | `lke_core` | Parsers and collectors: they return facts, never judgments | `core` |
| `src/tuning` | `lke_core` | Parameter catalog, transactions, journal, scheduling of tasks | `core` |
| `src/analyze` | `lke_core` | Judgments: bottlenecks, audit, readiness, benchmarks | `core`, `collect`, `tuning` |
| `src/helper` | `lke_helper`, `lke-helperd` | Requests, authorization, D-Bus service | domain, Qt D-Bus |
| `src/client` | `lke_helper` | D-Bus client of the helper | domain, Qt D-Bus |
| `src/gui` | `lke_gui` | Pages, widgets, sampling thread | everything above, Qt Widgets |
| `src/cli`, `src/app` | the executables | Assembly of the objects | everything above |

### 3.2 Ports

```mermaid
classDiagram
  direction LR
  class IFileSystem {
    <<port>>
    read(path, limit) Result~QByteArray~
    write(path, data) Status
    list(path) QStringList
    link(path) QString
    status(path) Result~FileStatus~
  }
  class IProcessRunner {
    <<port>>
    run(program, arguments, timeout) Result~ProcessOutput~
    locate(program) QString
  }
  class ITaskControl {
    <<port>>
    apply(settings) Status
  }
  class IPrivilegedClient {
    <<port>>
    execute(request, arguments, reply)
  }
  class IAuthorizer {
    <<port>>
    authorize(caller, permission, callback)
  }
  IFileSystem <|.. HostFileSystem
  IProcessRunner <|.. SystemProcessRunner
  IProcessRunner <|.. MockRunner
  ITaskControl <|.. LinuxTaskControl
  IPrivilegedClient <|.. DbusClient
  IPrivilegedClient <|.. LocalClient
  IAuthorizer <|.. PolkitAuthorizer
  IAuthorizer <|.. RootAuthorizer
  IAuthorizer <|.. SameUserAuthorizer
```

*Figure 3. The ports, their production adapters and the test doubles.*

`HostFileSystem` accepts another root directory. The tests use it to show the program a computer that does not exist, built in a temporary directory: 256 CPUs, a hybrid processor, or a kernel without PSI.

## 4. Error handling

```mermaid
classDiagram
  class ErrorCode {
    <<enumeration>>
    InvalidArgument
    NotFound
    Io
    Conflict
    Denied
    Unavailable
    Process
    Timeout
    Format
    Integrity
  }
  class Error {
    ErrorCode code
    QString message
    QString details
    fullText() QString
  }
  class Result {
    <<std::expected>>
    value T
    error Error
  }
  class Status {
    <<Result of void>>
  }
  Result --> Error : contains on failure
  Error --> ErrorCode
  Status --> Error
```

*Figure 4. `Result<T>` is an alias of `std::expected<T, Error>`.*

- `message` is a complete sentence for the user, translated. `details` keeps the technical context, for example the error output of `modprobe`.
- The code tells the caller how to react. `Denied` makes the interface use the helper instead of a direct system call, `Unavailable` shows an explanation instead of an error box.
- `[[nodiscard]]` on every function that returns a result makes the compiler reject a forgotten error.
- Across D-Bus, the code becomes the name of the D-Bus error, and the client rebuilds the same `Error`.

## 5. Observation

### 5.1 Collectors

| Class | Sources | Result |
|---|---|---|
| `SnapshotCollector` | `/proc/stat`, `meminfo`, `vmstat`, `pressure/*`, `schedstat`, `softirqs`, `diskstats`, `net/*`, `/sys/class/hwmon`, `drm`, cpufreq | `Snapshot`: all the counters at one time |
| `ProcessCollector` | `/proc/PID/stat`, `status`, `io`, `schedstat`, `cgroup` | Activity, policy, context switches, delays |
| `ProcessMemoryCollector` | `/proc/PID/smaps`, `smaps_rollup`, `status`, `pagemap` | VSS, RSS, PSS, USS and memory areas |
| `HardwareCollector` | `/sys/bus`, `/sys/class`, `/sys/firmware/dmi`, `pci.ids`, `usb.ids` | Components by category, with driver and module |
| `ModuleCollector` | `/proc/modules`, `/sys/module`, `modinfo`, `modprobe.d` | Modules, parameters, dependencies |
| `DeviceCollector` | `/dev`, `/sys/dev`, udev rules and database | Driver of each node, and the rules that apply |
| `BootLogReader`, `LogQuery` | `/dev/kmsg`, `journalctl`, `/var/log` | Kernel messages, with recognized problems |
| `PseudoFileExplorer` | `/proc`, `/sys` | Content with an explanation |
| `SecurityCollector` | `/sys/kernel/security`, `/sys/devices/system/cpu/vulnerabilities`, kernel configuration | LSM, hardening, vulnerabilities |
| `TraceFs`, BPF inventory | tracefs, `bpf()` system call | State of ftrace, loaded eBPF programs |

A collector returns **facts**. It never says that a value is good or bad: this is the role of the `analyze` module. The parsers are free functions on bytes, so a test only needs a text.

### 5.2 Counters and rates

Most files of the kernel contain counters that only increase. A value on the screen is therefore the difference between two snapshots, divided by the elapsed time.

```mermaid
classDiagram
  class SnapshotCollector {
    collect() Snapshot
  }
  class Snapshot {
    KernelStat stat
    memory, vmstat, pressure
    disks, interfaces
    sensors, gpus, frequencies
  }
  class Rates {
    cpu and cpus
    contextSwitches, interrupts
    disks, interfaces, runQueues
  }
  class MetricHistory {
    add(snapshot, rates) Status
    since(time, maximum) QList~HistoryPoint~
  }
  class Sample {
    Snapshot snapshot
    Rates rates
    findings, usage
  }
  SnapshotCollector ..> Snapshot : creates
  Rates ..> Snapshot : difference of two
  Sample *-- Snapshot
  Sample *-- Rates
  MetricHistory ..> Rates : stores
```

*Figure 5. From counters to a sample.*

A counter that decreases means that a device was removed and added again, or that the counter was reset. The rate is then zero instead of an enormous number.

### 5.3 Sampling thread

```mermaid
sequenceDiagram
  participant W as SamplingWorker (thread)
  participant C as SnapshotCollector
  participant E as BottleneckEngine
  participant H as MetricHistory
  participant M as Monitor (interface)
  participant P as Visible page
  loop every second
    W->>C: collect()
    C-->>W: Snapshot
    W->>W: compute the rates
    W->>E: analyze(snapshot, rates)
    E-->>W: findings
    W->>H: add(snapshot, rates)
    W--)M: sampled(shared pointer to a constant)
    M--)P: sampled()
    Note over P: A hidden page does nothing
  end
```

*Figure 6. The interface never waits for the kernel.*

- Reading some files takes several milliseconds, so the collection has its own thread. A sample is immutable and shared by a `std::shared_ptr<const Sample>`: there is no lock in the pages.
- Only the visible page is refreshed.
- Heavy inspections (the maps of a process, the hardware, the benchmarks) run with Qt Concurrent. The result is delivered only if the page still exists.

### 5.4 Long-term history

Points are stored in a SQLite database in the data directory of the user. The Performance page reads at most 600 points for any duration: the database groups them by interval, so a day costs the same as a minute.

## 6. Map of the kernel

The map is a grid of six layers and six functions. A brick is data: title, description, source directories, related page, related paths, and a function that inspects it.

| | System | Processing | Memory | Storage | Network | Devices |
|---|---|---|---|---|---|---|
| **Interfaces** | /proc, /sys | System calls | Virtual memory | VFS | Sockets | Terminals |
| **Core** | Security | Processes | Paging | File systems | Protocols | IPC |
| **Internal** | Tracing, eBPF | Process scheduler | Page cache | Cryptography | Netfilter | Device model |
| **Abstraction** | Time | Interrupts | Allocators | Block layer | Packet scheduler | Power |
| **Drivers** | USB | ALSA | I/O schedulers | Disk drivers | Network drivers | DRM |
| **Hardware** | Buses, sensors | Processor | MMU, RAM | Disks | Adapters | GPU, inputs |

```mermaid
classDiagram
  class KernelBrick {
    id, title, description
    layer KernelLayer
    function KernelFunction
    sources, files, page
    inspect(context) BrickReport
  }
  class InspectionContext {
    files IFileSystem
    snapshot, rates
  }
  class BrickReport {
    headline
    facts QList~Fact~
    severity
  }
  class KernelMap {
    <<widget>>
    paintEvent()
  }
  KernelMap o-- KernelBrick : 36
  KernelBrick ..> InspectionContext : reads
  KernelBrick ..> BrickReport : returns
```

*Figure 7. The command line uses the same bricks for `lke-cli overview`.*

![Figure 8. The map in the Overview page.](images/overview.png)

## 7. Analysis

### 7.1 Bottleneck engine

The engine applies the USE method: for each resource, its **utilization**, its **saturation** and its **errors**. A high utilization alone is not a problem. A processor at 100 % is what a computation needs, but tasks that wait are a problem.

```mermaid
classDiagram
  class IBottleneckRule {
    <<strategy>>
    evaluate(context) optional~Finding~
  }
  class FunctionRule {
    evaluate(context) optional~Finding~
  }
  class BottleneckEngine {
    rules
    window deque~Sample~
    analyze(snapshot, rates) QList~Finding~
    usage(snapshot) QList~ResourceUsage~
  }
  class AnalysisContext {
    snapshot
    average Rates
  }
  class Finding {
    id, resource, title
    evidence, explanation
    severity, score
    tunables QStringList
  }
  IBottleneckRule <|.. FunctionRule
  BottleneckEngine *-- IBottleneckRule
  BottleneckEngine ..> AnalysisContext : builds
  IBottleneckRule ..> Finding : returns
```

*Figure 9. Strategy pattern: a rule can be added or tested alone.*

- The rates are averaged over a window of 10 samples. A peak of one second does not create an alert.
- A finding always contains its **evidence**, the measured values. The user can disagree with a conclusion, but can verify it.
- `LimitingFactor` answers the question of a player, "what limits my frame rate?": the graphics card, one thread, all the cores, the memory, the disk or the heat.

### 7.2 Scheduling analysis

The scheduler advisor needs the wait time of the tasks (`/proc/PID/schedstat`), their policies, the topology of the processor and the isolated CPUs. It finds, for example:

| Situation | Why it matters |
|---|---|
| A ready task waits for a processor | This delay creates irregular frame times and audio dropouts |
| Several `SCHED_FIFO` tasks on one CPU | A task never yields to another of the same priority |
| A real-time task at the priority of the kernel threads or above | It can block the interrupts that it waits for |
| The main thread of a game on an efficiency core | A hybrid processor has two speeds |
| Background tasks compete with interactive ones | `SCHED_BATCH` or a nice value separates them |

Each advice carries a possible correction, as a list of tasks or of kernel settings, which follows the same path as any other change.

### 7.3 Readiness

`ReadinessChecker` compares the configuration with one of four workloads: games, low latency, real time and server. A check has a tone (good, warning, error or neutral), the present value, an advice, and the changes that satisfy it when they exist. The score is the share of the checks that are good, without the neutral ones.

### 7.4 Global audit

```mermaid
sequenceDiagram
  actor U as User
  participant P as AuditPage
  participant A as SystemAudit
  participant D as ChangesDialog
  participant X as AppContext
  participant H as Helper
  U->>P: selects a workload
  P->>A: audit(snapshot, rates, processes, workload)
  A->>A: processor, memory, storage, network, limits
  A->>A: keep only what differs from the present state
  A-->>P: recommendations with evidence
  U->>P: checks some of them
  P->>D: planned changes
  D-->>U: current value, proposed value, risk, persistence
  U->>D: confirms, with or without persistence
  D->>X: apply(changes, persistent, reason)
  X->>H: tuning.apply
  H-->>X: transaction
  X-->>P: settingsChanged()
  P->>A: audit again
```

*Figure 10. The audit proposes, the user decides.*

A recommendation depends on the state of the computer, not on a list of recipes. For example, a larger listen queue is proposed only if the kernel counted overflows, and the TCP buffers depend on the speed of the real link. When a setting cannot fix the cause, the audit says so: no parameter replaces a working fan.

![Figure 11. Audit page: evidence, explanation and planned changes.](images/audit.png)

### 7.5 Scheduler benchmarks

The comparison applies one configuration at a time on the real hardware, measures it, and restores the previous state.

```mermaid
sequenceDiagram
  participant P as SchedulerPage
  participant B as runTrials
  participant E as TrialEnvironment
  participant K as Kernel
  P->>B: trials, workload
  loop each configuration
    B->>E: apply(trial)
    E->>K: scheduler, policy or governor
    B->>K: measure wake-up latency, switches, throughput
    B->>E: undo()
    E->>K: previous values
  end
  P->>P: rankTrials(results, workload)
  alt the gain is 10 % or more
    P->>P: proposes the best configuration
  else
    P->>P: says that the difference is not significant
  end
  Note over B,K: Stops with an error if the original settings cannot be restored
```

*Figure 12. A result that is not above the noise is reported as such.*

- **Process**: policies `SCHED_OTHER`, `SCHED_BATCH`, `SCHED_FIFO` and others, preemption modes, base time slices and frequency governors, when the kernel provides them.
- **I/O**: each scheduler offered by the queue of the disk, with direct I/O on a temporary file that is deleted.
- The disk measurements keep the median of three rounds, so that one stall does not decide the result. A gain below 10 % is considered as noise, because the test is short and the temperature of the computer changes during the comparison.
- A cancellation takes effect after the restoration of the current configuration.

## 8. Tuning

### 8.1 Classes

```mermaid
classDiagram
  class SysctlCatalog {
    builtIn() SysctlCatalog
    find(key) SysctlParameter
    validate(key, value) Status
    profiles() QList~TuningProfile~
  }
  class SysctlParameter {
    key, title, details
    type ValueType
    minimum, maximum, choices
    risk Risk
  }
  class TuningService {
    apply(changes, persistent, reason, uid)
    rollback(id)
    rollbackAll()
    history()
  }
  class TuningTransaction {
    id, time, uid, reason
    changes QList~TuningChange~
    persistent, rolledBack
  }
  class TuningChange {
    target, value
    previous
    persistedBefore
  }
  class TuningJournal {
    save(transaction)
    load(id)
  }
  class PersistentSettings {
    load()
    save(settings)
  }
  TuningService --> SysctlCatalog : validates with
  TuningService *-- TuningJournal
  TuningService *-- PersistentSettings
  TuningJournal ..> TuningTransaction
  TuningTransaction *-- TuningChange
  SysctlCatalog o-- SysctlParameter : 130
```

*Figure 13. A transaction contains everything needed to undo it.*

### 8.2 Applying a change

```mermaid
sequenceDiagram
  participant S as TuningService
  participant C as SysctlCatalog
  participant J as Journal
  participant K as /proc/sys and /sys
  participant F as Persistent files
  S->>S: is each target allowed?
  S->>C: validate(key, value)
  S->>K: read the previous values
  S->>J: save the transaction before any change
  loop each change
    S->>K: write
    S->>K: read again and compare
  end
  alt every value was accepted
    opt persistent
      S->>F: replace the file atomically
    end
    S-->>S: success
  else one value was refused
    S->>K: restore the values already changed
    S->>J: mark as rolled back
    S-->>S: error with the refused parameter
  end
```

*Figure 14. All or nothing.*

- The journal is written **first**. If the computer stops in the middle of a change, the previous values are known.
- The value is read again after the write. The kernel may round it: the change fails only when the kernel ignored it completely.
- A rollback restores the value and also the persistent configuration that existed before.

### 8.3 States of a transaction

```mermaid
stateDiagram-v2
  [*] --> Validated : request
  Validated --> [*] : refused
  Validated --> Recorded : journal
  Recorded --> Applied : verified
  Recorded --> RolledBack : write failure
  Applied --> RolledBack : rollback
  RolledBack --> [*]
```

*Figure 15. Life of a transaction.*

### 8.4 Persistence

| Target | File | Applied at boot by |
|---|---|---|
| sysctl | `/etc/sysctl.d/99-zz-linux-kernel-explorer.conf` | `systemd-sysctl`, or the sysctl service of the init system |
| Attribute of `/sys` | `/etc/tmpfiles.d/linux-kernel-explorer.conf` | `systemd-tmpfiles` |

The name `99-zz-` places the file after the others. Some targets are never persistent, because their name can designate another object after a reboot: interrupt numbers, and the disks named `sd*`, `vd*` or `dm-*`. The interface says so before the change.

### 8.5 Targets that are always refused

- `kernel.core_pattern`, `kernel.modprobe`, `kernel.hotplug`, `kernel.poweroff_cmd`, `kernel.usermodehelper.*` and `fs.binfmt_misc.*`: they make the kernel run a program as root.
- Every attribute of `/sys` that is not in the allowlist of `TuningService.cpp`.

### 8.6 Scheduling of a task

`LinuxTaskControl` uses the system calls `sched_setattr` and `sched_setaffinity`. It verifies that the process is still the same one with its start time, because the kernel reuses the identifiers. The interface first tries without privilege: a user can lower the priority of a personal process without a password. Only a refusal leads to the helper.

## 9. Privilege separation

### 9.1 Request

```mermaid
sequenceDiagram
  actor U as User
  participant G as Interface
  participant B as System bus
  participant H as lke-helperd
  participant P as polkit
  participant K as Kernel
  U->>G: Apply
  G->>B: Execute("tuning.apply", JSON)
  B->>H: starts the service if needed
  H->>B: which uid sent the message?
  H->>P: CheckAuthorization(bus name, action)
  P-->>U: password dialog of the desktop
  U-->>P: password
  alt authorized
    P-->>H: yes
    H->>H: validate everything again
    H->>K: apply
    H-->>G: transaction
  else refused
    P-->>H: no
    H-->>G: error Denied
  end
  Note over H: Exits after 60 seconds without a request
```

*Figure 16. The password is given to polkit, never to the program.*

### 9.2 Classes of the helper

```mermaid
classDiagram
  class BusService {
    Execute(request, arguments) QString
    idle()
  }
  class RequestDispatcher {
    commands
    dispatch(request, arguments, caller, reply)
  }
  class HelperServices {
    files, runner, tuning
    tasks, trace, bpf
  }
  class Caller {
    busName
    uid
  }
  BusService --> RequestDispatcher : forwards
  RequestDispatcher --> IAuthorizer : asks first
  RequestDispatcher *-- HelperServices
  RequestDispatcher ..> Caller
  LocalClient *-- RequestDispatcher : same requests with sudo
```

*Figure 17. Command pattern: a request is a name, a permission and a function.*

The dispatcher asks for the authorization **before** it calls the function, for every request. A new request cannot be registered without a permission.

### 9.3 Permissions

| polkit action | Default | Requests |
|---|---|---|
| `...linuxkernelexplorer.inspect` | Administrator, remembered for a few minutes | Protected files, memory of other users, eBPF, trace, history |
| `...linuxkernelexplorer.tune` | Administrator, remembered for a few minutes | sysctl, attributes, scheduling, ftrace |
| `...linuxkernelexplorer.modules` | Administrator, at each request | Loading and unloading modules |

### 9.4 Threats

| Threat | Protection |
|---|---|
| A program of the user sends requests to the helper | polkit authorizes each request, the password dialog names the action |
| The helper is used to read any file | Closed list of files for `inspect.file` |
| The helper is used to become root through a setting | Denylist of sysctl, allowlist of `/sys` attributes |
| Injection of options in `modprobe` | Strict expression for names and parameters, `--` before the name, no shell |
| Path traversal through a sysctl name or a transaction | Names are validated and converted to a normalized path, `\z` refuses a final newline |
| Another process takes the identifier of the caller | The caller is identified by its bus name, not by its PID |
| The helper has a defect | systemd sandbox: read-only system, no network, no new privilege, reduced capabilities |
| The kernel receives a dangerous but valid value | Ranges and risk of the catalog, explicit confirmation, rollback |

The remaining risk must be stated clearly: a user who can type the administrator password can make the computer unstable. The program explains the risk, and does not forbid an expert decision.

## 10. Graphical interface

```mermaid
classDiagram
  class MainWindow {
    navigation
    openPage(page, argument)
    showAbout()
  }
  class AppContext {
    <<facade>>
    monitor()
    request(...)
    apply(changes, persistent, reason)
    rollback(id)
    schedule(settings)
  }
  class Monitor {
    <<observable>>
    last() Sample
    recent()
    sampled(sample)
  }
  class SamplingWorker {
    sample()
  }
  class Page {
    <<abstract>>
    open(argument)
    refresh()
    update(sample)
  }
  MainWindow *-- Page : 16
  MainWindow --> AppContext
  Page --> AppContext : uses
  AppContext *-- Monitor
  Monitor *-- SamplingWorker : in a thread
  Page ..> Monitor : observes
  AppContext --> IPrivilegedClient
```

*Figure 18. A page only knows the facade.*

| Page | Purpose |
|---|---|
| Overview | Map of the kernel and present limiting factor |
| System audit | Recommendations for a workload, applied in one transaction |
| Bottlenecks | USE matrix, findings, readiness, quick measurements |
| Performance | Charts, live or from the history |
| Processes | Activity, scheduling, memory areas, translation of addresses |
| Scheduler | Run queues, interrupts, advice, comparison of schedulers |
| Memory | Physical memory, zones, fragmentation, slabs, use by process |
| Tuning | Configurator of 130 explained parameters and all the others, 8 profiles, history |
| Hardware | Inventory by component or by kernel module |
| Devices | Nodes of `/dev`, drivers, udev rules |
| Modules | Parameters, dependency graph, loading |
| Explorer | `/proc` and `/sys`, one tree each, with explanations. Links are followed only inside these two file systems |
| Kernel log | Live messages, previous boots, search language |
| Tracing | ftrace and eBPF |
| Security | LSM, hardening, vulnerabilities, kernel configuration |
| Settings | Language, theme, interval |

The charts are painted by the program (`Chart` widget). A line has a maximum of one point for each pixel, so the cost does not depend on the duration.

### 10.1 Languages

The source texts are in English. The Qt translations cover French, German, Dutch, Spanish, Italian, Portuguese, Indonesian, Traditional Chinese, Japanese, Russian and Korean, and are compiled in the program. The language follows the system, or a setting. A test verifies that each language is complete and that the placeholders `%1` are kept.

The long technical descriptions of the parameters and of the pseudo files are data in `data/catalog`, and exist only in English.

## 11. Design patterns

| Pattern | Where | Reason |
|---|---|---|
| Ports and adapters | `IFileSystem`, `IProcessRunner`, `ITaskControl`, `IPrivilegedClient`, `IAuthorizer` | Tests without root, helper independent from the transport |
| Strategy | `IBottleneckRule`, `IAuthorizer` | Rules and authorization can be replaced |
| Command | `RequestDispatcher` | One authorization path for every request |
| Memento | `TuningTransaction` | Rollback to the previous state |
| Observer | `Monitor`, Qt signals | Pages do not know the source of the data |
| Facade | `AppContext` | One entry point for the pages |
| Data-driven | Kernel map, catalogs, checks, trials | New knowledge without new classes |
| Dependency injection | Constructors, assembly in `main.cpp` | No global state |

## 12. Tests

| Level | Tool | What it proves |
|---|---|---|
| Unit | Google Test, Google Mock | Parsers, rules, transactions, refusals, with a simulated computer |
| Helper | Private D-Bus session | Real bus, real process, authorization |
| Interface | Qt offscreen | Every page is built and refreshed in every language |
| Scripts | shell | Detection, options, safe paths of the installation |
| Namespace | `unshare` | Changes and rollback on the real `/proc/sys/net` of a private network namespace |
| Container | Docker | Installation, use and removal on each distribution, with no remaining file or package |
| Virtual machine | QEMU, Debian 13 | Real root: polkit, systemd sandbox, eBPF, ftrace, modules, persistence after a reboot |

No test changes the kernel of the computer that runs it.

## 13. Build and installation

```mermaid
flowchart TB
  detect["detect distribution,<br/>desktop, init system"] --> packages["install the<br/>missing packages"]
  packages --> build["build in a<br/>temporary directory"]
  build --> files["install the files"]
  files --> record[("installation journal")]
  packages --> record
  record --> remove["uninstall.sh"]
  remove --> restore["restore the<br/>kernel settings"]
  restore --> clean["remove only what<br/>was recorded"]
```

*Figure 19. The uninstallation reads what the installation wrote.*

The installation records each package that it adds and each file that it creates. A package that was already present is never removed.

## 14. Decisions

### 14.1 Qt Widgets instead of Qt Quick

Large tables that change every second are the main content. Widgets display them with little memory, without a graphics driver, and the same packages exist on every supported distribution.

### 14.2 C++23 with GCC 12 as the minimum

`std::expected` makes the errors visible in the signatures. GCC 12 is available on Debian 12 and Ubuntu 22.04. `std::print` and `std::generator` are not used, because GCC 12 does not have them.

### 14.3 Painted charts instead of Qt Charts

Qt Charts has another license (GPL or commercial), incompatible with a simple MIT distribution, and is not packaged everywhere for Qt 6.2. The program only needs lines and areas.

### 14.4 One D-Bus method with JSON

`Execute(request, arguments)` keeps the D-Bus contract stable: a new request does not change the interface. The cost is that the types are verified by the helper instead of the bus. The helper must validate all the values anyway.

### 14.5 bpf() instead of bpftool or libbpf

The inventory only needs a few commands of the system call. `bpftool` depends on the version of the kernel on some distributions, and its output is not a contract.

### 14.6 No permanent daemon

A root process that waits for years is a permanent target. The activation by D-Bus costs a few milliseconds at the first request.

### 14.7 systemd-tmpfiles for the attributes of /sys

It is present with systemd, runs early at boot, and its format is simple. The program does not need its own service at boot. Without systemd, `/sys` settings are not restored at boot, and the interface only promises what the init system provides.

### 14.8 No logging library

The helper writes to the standard error output, which systemd stores in the journal. The tuning journal is a separate, structured file for each transaction. A library such as spdlog would not add anything.

## 15. Limits

- The dashboard shows what the kernel publishes. The power of a GPU, or its utilization with the proprietary NVIDIA driver, depends on what the driver exports.
- PSI, `schedstat`, BTF, `sched_ext` or `debugfs` can be absent. The related information is then marked as unavailable.
- The measurements of the comparison are short. They rank configurations on one computer, and are not a certification of real-time latency. `cyclictest` for hours under load remains the reference.
- Kernel lockdown and Secure Boot can forbid some operations even for root.
- The translation of an address shows the page tables of a process as the kernel publishes them in `pagemap`. The kernel hides the physical page numbers from programs without privileges.

## 16. Extending the program

| To add | Where | Do not forget |
|---|---|---|
| A sysctl explanation | `data/catalog/sysctl.json` | Range, risk, a reliable source |
| An explanation of a pseudo file | `data/catalog/pseudofiles.json` | The most specific pattern wins |
| A bottleneck rule | `src/analyze/Bottlenecks.cpp` | Evidence in the finding, a test for each side of the threshold |
| An audit recommendation | `src/analyze/SystemAudit.cpp` | Propose nothing when the state is already correct |
| A privileged request | `src/helper/Requests.cpp` | The smallest permission, validation, a refusal test, `docs/dbus-api.md` |
| A page | `src/gui/pages`, then `MainWindow.cpp` | Translations, screenshot |
| A language | `translations/`, `src/gui/Languages.cpp` | `make translations` |
