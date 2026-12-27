#!/usr/bin/env bash
# Scenarios of the virtual machine, run as root by vm.py: "before", then "after" a reboot.
# They change a real kernel. Never run them on a computer that matters.
set -u
[[ "$(systemd-detect-virt)" == kvm && -d /mnt/stage ]] || { echo "Only for the virtual machine."; exit 1; }

FAILURES=0
CLI=/usr/local/bin/lke-cli
THP=/sys/kernel/mm/transparent_hugepage/enabled
check() { # check DESCRIPTION COMMAND...
    local text="$1"
    shift
    if "$@" >/tmp/output 2>&1; then
        echo "ok   $text"
    else
        echo "FAIL $text"
        tail -n 8 /tmp/output
        FAILURES=$((FAILURES + 1))
    fi
}
fails() { ! "$@"; }
alice() { runuser -u alice -- env HOME=/home/alice "$@"; }
# A request of the regular user, through the system bus and polkit.
ask() { # ask REQUEST ARGUMENTS
    alice dbus-send --system --print-reply=literal --reply-timeout=60000 --dest=io.github.thierryg.LinuxKernelExplorer1 \
        /io/github/thierryg/LinuxKernelExplorer1 io.github.thierryg.LinuxKernelExplorer1.Execute "string:$1" "string:$2"
}
answers() { # answers PATTERN REQUEST ARGUMENTS
    ask "$2" "$3" | tee /tmp/answer | grep -qE "$1" || { head -c 1500 /tmp/answer; return 1; }
}
value() { [[ "$(cat "$1")" == "$2" ]] || { echo "$1 is $(cat "$1"), not $2"; return 1; }; }
contains() { grep -qF "$2" "$1" || { cat "$1"; return 1; }; }

if [[ "$1" == after ]]; then
    check "the sysctl setting is kept after a reboot" value /proc/sys/vm/swappiness 17
    check "the /sys setting is kept after a reboot" contains "$THP" "[never]"
    check "the setting that was not persistent is gone" fails value /proc/sys/vm/vfs_cache_pressure 77
    check "the helper can undo everything" /usr/local/libexec/lke-helperd --revert-all
    check "the original value is back" value /proc/sys/vm/swappiness "$(cat /root/swappiness)"
    check "the /sys original value is back" fails contains "$THP" "[never]"
    check "no persistent file remains" fails ls /etc/sysctl.d/99-zz-linux-kernel-explorer.conf /etc/tmpfiles.d/linux-kernel-explorer.conf
    echo "$FAILURES failures after the reboot"
    exit $((FAILURES > 0))
fi

useradd -m alice
cat /proc/sys/vm/swappiness >/root/swappiness
check "no helper runs before it is needed" fails systemctl is-active lke-helperd
check "polkit refuses a user without a password" fails ask tuning.apply '{"changes":[{"target":"vm.swappiness","value":"3"}]}'
check "nothing changed" value /proc/sys/vm/swappiness "$(cat /root/swappiness)"
check "the helper was started on demand" systemctl is-active lke-helperd
systemd-analyze security lke-helperd --no-pager 2>/dev/null | tail -n 1

# From here, polkit accepts the user, as if the password had been typed.
cat >/etc/polkit-1/rules.d/00-test.rules <<'RULE'
polkit.addRule(function(action, subject) {
    if (action.id.indexOf("io.github.thierryg.linuxkernelexplorer.") == 0 && subject.user == "alice") { return polkit.Result.YES; }
});
RULE
systemctl restart polkit
check "a persistent sysctl change" alice "$CLI" --persistent sysctl vm.swappiness=17
check "the kernel uses the value" value /proc/sys/vm/swappiness 17
check "a temporary sysctl change" alice "$CLI" sysctl vm.vfs_cache_pressure=77
check "the kernel uses the temporary value" value /proc/sys/vm/vfs_cache_pressure 77
check "a persistent /sys change" ask tuning.apply "{\"persistent\":true,\"changes\":[{\"target\":\"$THP\",\"value\":\"never\"}]}"
check "the kernel uses the /sys value" contains "$THP" "[never]"
check "a wrong value is refused" fails alice "$CLI" sysctl vm.swappiness=9999
check "a path outside of the list is refused" fails ask tuning.apply '{"changes":[{"target":"/sys/power/state","value":"mem"}]}'
check "a file outside of the list is refused" fails ask inspect.file '{"path":"/etc/shadow"}'
check "the history contains the user" answers "$(id -u alice)" tuning.history '{}'

SCHEDULER=/sys/block/vda/queue/scheduler
check "the I/O scheduler of a disk" ask tuning.apply "{\"changes\":[{\"target\":\"$SCHEDULER\",\"value\":\"mq-deadline\"}]}"
check "the kernel uses the I/O scheduler" contains "$SCHEDULER" "[mq-deadline]"

sleep 300 &
TASK=$!
START="$(awk '{ print $22 }' "/proc/$TASK/stat")"
check "a real-time policy" ask task.schedule "{\"pid\":$TASK,\"start\":\"$START\",\"policy\":1,\"priority\":10,\"affinity\":\"1\"}"
check "the kernel uses the policy" bash -c "chrt -p $TASK | grep -q SCHED_FIFO"

check "a process that was replaced is refused" fails ask task.schedule "{\"pid\":$TASK,\"start\":\"1\",\"policy\":0}"

check "loading a module with a parameter" ask module.load '{"name":"dummy","parameters":["numdummies=2"]}'
check "the module is loaded" test -d /sys/module/dummy -a -e /sys/class/net/dummy1
check "a harmful module name is refused" fails ask module.load '{"name":"-C/tmp/evil"}'
check "unloading a module" ask module.unload '{"name":"dummy"}'
check "the module is gone" fails test -d /sys/module/dummy

check "the eBPF programs" answers '"tag":"[0-9a-f]{16}"' inspect.bpf '{}'
check "the eBPF command" alice "$CLI" bpf
head -n 5 /tmp/output
check "the state of ftrace" answers '"tracers":\[[^]]*"nop"' trace.status '{}'
check "the events of ftrace" answers 'sched:sched_switch' trace.events '{}'
check "recording the context switches" ask trace.configure '{"enabled":true,"tracer":"nop","buffer":1024,"events":["sched:sched_switch"]}'
sleep 1
trace() { ask trace.read '{}' | grep -oE '[A-Za-z0-9+/=]{200,}' | head -n 1 | base64 -d | grep -q 'sched_switch:'; }
check "the trace contains the context switches" trace
check "resetting ftrace" ask trace.reset '{}'
check "ftrace records nothing" value /sys/kernel/tracing/events/enable 0
check "protected files" answers '"result":"[A-Za-z0-9+/]{40}' inspect.file '{"path":"/proc/slabinfo"}'
check "the memory of a process of root" answers smaps inspect.process '{"pid":1}'

check "comparing the process schedulers" "$CLI" bench-process realtime
cat /tmp/output | tail -n 12
check "comparing the I/O schedulers" "$CLI" bench-io /var/tmp
cat /tmp/output | tail -n 10
check "the I/O scheduler is restored after the comparison" contains "$SCHEDULER" "[mq-deadline]"
check "the audit" "$CLI" audit server
check "the helper logs no error" fails grep -iE 'critical|assert|segfault' <(journalctl -u lke-helperd --no-pager)
echo "$FAILURES failures before the reboot"
exit $((FAILURES > 0))
