# D-Bus interface of the helper

| | |
|---|---|
| Bus | System |
| Name | `io.github.thierryg.LinuxKernelExplorer1` |
| Path | `/io/github/thierryg/LinuxKernelExplorer1` |
| Interface | `io.github.thierryg.LinuxKernelExplorer1` |
| Method | `Execute(s request, s arguments) -> s` |

`arguments` is a JSON object of at most 1 MiB. The answer is `{"result": ...}`. A failure is a
D-Bus error named `io.github.thierryg.LinuxKernelExplorer1.Error.E<code>`, where the code is
the index in `ErrorCode` (`src/core/Result.h`). The last figure of the interface name changes
if the contract is broken.

```sh
busctl call io.github.thierryg.LinuxKernelExplorer1 /io/github/thierryg/LinuxKernelExplorer1 \
  io.github.thierryg.LinuxKernelExplorer1 Execute ss tuning.history '{}'
```

## Requests

The permission is the last word of the polkit action
`io.github.thierryg.linuxkernelexplorer.<permission>`.

| Request | Permission | Arguments | Result |
|---|---|---|---|
| `inspect.file` | inspect | `path`: one of a closed list | Content in Base64 |
| `inspect.process` | inspect | `pid` | `smaps` and `status` in Base64 |
| `inspect.bpf` | inspect | | `programs` and `maps` |
| `tuning.history` | inspect | | List of transactions |
| `tuning.apply` | tune | `changes`, `persistent`, `reason` | Transaction |
| `tuning.rollback` | tune | `id` | Transaction |
| `task.schedule` | tune | See below | `true` |
| `trace.status` | inspect | | State of ftrace |
| `trace.events` | inspect | | Names of the events |
| `trace.read` | inspect | | Last MiB of the trace, in Base64 |
| `trace.configure` | tune | `enabled`, `tracer`, `buffer`, `events`, `functions` | `true` |
| `trace.reset` | tune | | `true` |
| `module.load` | modules | `name`, `parameters`: list of `name=value` | `true` |
| `module.unload` | modules | `name` | `true` |

## Changes

```json
{
  "changes": [
    {"target": "vm.swappiness", "value": "10"},
    {"target": "/sys/block/nvme0n1/queue/scheduler", "value": "none"}
  ],
  "persistent": false,
  "reason": "Less swap for the database"
}
```

A target is a sysctl name, or an attribute of `/sys` or `/proc/irq` in the allowlist of
`src/tuning/TuningService.cpp`. All the changes are applied, or none. A transaction contains
`id`, `time`, `uid`, `reason`, `persistent`, `rolledBack`, and the `previous` value of each
change.

## Scheduling

```json
{"pid": 4242, "start": "987654", "policy": 1, "priority": 10, "affinity": "2-3", "allThreads": true}
```

| Field | Meaning |
|---|---|
| `start` | Start time of the process (field 22 of `/proc/PID/stat`). It must match, because a PID can be reused |
| `policy` | 0 other, 1 FIFO, 2 round robin, 3 batch, 5 idle, 6 deadline |
| `nice` | -20 to 19, for the policies 0, 3 and 5 |
| `priority` | 1 to 99, for the policies 1 and 2 |
| `runtime`, `deadline`, `period` | Nanoseconds, for the policy 6, with `allThreads` false and no affinity |
| `affinity` | List of CPUs. Empty: no change |
