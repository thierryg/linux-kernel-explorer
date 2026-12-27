#!/usr/bin/env bash
# Changes real kernel settings through the command line, in private namespaces: the
# network parameters used here belong to the namespace, not to the computer. The files
# are written in a private view of /etc and /var/lib.
#
# Usage: test_namespace.sh LKE_CLI LKE_HELPERD
set -uo pipefail
CLI="$(readlink -f "$1")" HELPER="$(readlink -f "$2")"
if [[ "${LKE_INSIDE:-}" != 1 ]]; then
    unshare -rnm true 2>/dev/null || { echo "User namespaces are not available."; exit 77; }
    LKE_INSIDE=1 exec unshare -rnm bash "$0" "$CLI" "$HELPER"
fi
mount -t tmpfs none /var/lib
mkdir -p /var/lib/etc/{sysctl.d,tmpfiles.d}
mount --bind /var/lib/etc/sysctl.d /etc/sysctl.d
[[ ! -d /etc/tmpfiles.d ]] || mount --bind /var/lib/etc/tmpfiles.d /etc/tmpfiles.d

FAILURES=0
KEY=net.ipv4.tcp_fin_timeout FILE=/proc/sys/net/ipv4/tcp_fin_timeout
CONF=/etc/sysctl.d/99-zz-linux-kernel-explorer.conf
check() {
    local description="$1"
    shift
    if "$@" >/tmp/lke-test.$$ 2>&1; then
        printf 'ok   %s\n' "$description"
    else
        printf 'FAIL %s\n' "$description"
        sed 's/^/     /' /tmp/lke-test.$$
        FAILURES=$((FAILURES + 1))
    fi
}
trap 'rm -f /tmp/lke-test.$$' EXIT
value() { [[ "$(cat "$FILE")" == "$1" ]]; }

INITIAL="$(cat "$FILE")"
check "a parameter is applied" "$CLI" sysctl "$KEY=17"
check "the kernel has the new value" value 17
check "nothing is persistent by default" test ! -e "$CONF"
check "a parameter is applied and kept" "$CLI" sysctl --persistent "$KEY=19"
check "the file contains the value" grep -qx "$KEY = 19" "$CONF"
check "sysctl accepts the file" sysctl -q -p "$CONF"
check "an unacceptable value is refused" bash -c '! "$@"' _ "$CLI" sysctl "$KEY=-5"
check "a program for core dumps is refused" bash -c '! "$@"' _ "$CLI" sysctl "kernel.core_pattern=|/bin/sh"
check "the refusals changed nothing" value 19
check "the history lists the changes" bash -c '[[ "$("$1" history | grep -c tcp_fin_timeout)" -ge 2 ]]' _ "$CLI"
check "everything is undone by the helper" "$HELPER" --revert-all
check "the initial value is back" value "$INITIAL"
check "the persistent file is deleted" test ! -e "$CONF"
printf '%s failures\n' "$FAILURES"
((FAILURES == 0))
