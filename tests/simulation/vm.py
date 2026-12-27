#!/usr/bin/env python3
"""Tests the privileged helper as root in a disposable virtual machine.

    vm.py --work DIR STAGE     copies STAGE on / of a Debian 13 and runs scenarios.sh

The first run downloads the image of Debian and installs the libraries: later runs
start from this prepared disk. The machine works on an overlay that is deleted at the
end, so nothing reaches the kernel or the files of the computer. Needs QEMU, KVM and curl.
"""

import argparse
import pathlib
import re
import select
import subprocess
import sys
import time

IMAGE = "https://cloud.debian.org/images/cloud/trixie/latest/debian-13-nocloud-amd64.qcow2"
PACKAGES = "libqt6widgets6 libqt6dbus6 libqt6svg6 libsqlite3-0 polkitd kmod dbus procps udev"
PASSWORD = "simulation"  # Only for the disposable machine, which nothing can reach from outside.


class Machine:
    """Debian started by QEMU and driven through its serial console."""

    def __init__(self, disk, shares=None):
        command = ["qemu-system-x86_64", "-enable-kvm", "-cpu", "host", "-smp", "4", "-m", "2048", "-display", "none",
                   "-serial", "stdio", "-monitor", "none", "-drive", f"file={disk},if=virtio,cache=unsafe",
                   "-nic", "user,model=virtio-net-pci"]
        # Answers to the questions of systemd-firstboot.
        for name, value in {"firstboot.locale": "C.UTF-8", "firstboot.timezone": "UTC", "firstboot.keymap": "us",
                            "passwd.shell.root": "/bin/bash", "passwd.plaintext-password.root": PASSWORD}.items():
            command += ["-smbios", f"type=11,value=io.systemd.credential:{name}={value}"]
        for tag, path in (shares or {}).items():
            command += ["-virtfs", f"local,path={path},mount_tag={tag},security_model=none,readonly=on,id={tag}"]
        self.process = subprocess.Popen(command, stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.STDOUT)
        self.output = b""

    def __enter__(self):
        return self

    def __exit__(self, *_):
        try:
            self.send("sync; poweroff -f")
            self.process.wait(20)
        except (subprocess.TimeoutExpired, OSError):
            self.process.kill()

    def wait_for(self, pattern, timeout):
        limit = time.monotonic() + timeout
        while not (match := re.search(pattern, self.output)):
            left = limit - time.monotonic()
            if left <= 0 or not select.select([self.process.stdout], [], [], left)[0]:
                raise TimeoutError(f"{pattern!r} not received:\n" + self.output[-3000:].decode(errors="replace"))
            data = self.process.stdout.read1(65536)
            if not data:
                raise ConnectionError(self.output[-3000:].decode(errors="replace"))
            self.output += data
        text, self.output = self.output[:match.start()], self.output[match.end():]
        return text.decode(errors="replace"), match

    def login(self):
        # systemd-firstboot can still ask for a password or a shell: both stay empty.
        while self.wait_for(rb"login: |any key to proceed|to skip[^\n]*: ", 90)[1][0] != b"login: ":
            self.send("")
        self.send("root")
        if self.wait_for(rb"# |Password: ", 30)[1][0] != b"# ":
            self.send(PASSWORD)
            self.wait_for(rb"# ", 30)
        self.run("stty -echo cols 200; bind 'set enable-bracketed-paste off'; export PS1=; dmesg -n 1", 20)

    def send(self, line):
        self.process.stdin.write(line.encode() + b"\n")
        self.process.stdin.flush()

    def run(self, command, timeout=60, check=True):
        self.send(f"{command}; echo \"<<$?\"\">>\"")
        text, match = self.wait_for(rb"<<(\d+)>>", timeout)
        text = text.replace("\r", "").strip()
        if check and match[1] != b"0":
            raise RuntimeError(f"{command}\n{text[-4000:]}")
        return text, int(match[1])


def prepare(work):
    """Returns the disk with the libraries, built once."""
    ready = work / "prepared.qcow2"
    if ready.exists():
        return ready
    disk = work / "download.qcow2"
    # curl uses IPv4 when the IPv6 path of a mirror does not answer.
    subprocess.run(["curl", "-fsSL", "--retry", "3", "-o", disk, IMAGE], check=True)
    with Machine(disk) as machine:
        machine.login()
        machine.run("export DEBIAN_FRONTEND=noninteractive; (apt-get -q update && apt-get -qy install --no-install-recommends "
                    f"{PACKAGES} && apt-get clean) >/tmp/apt.log 2>&1 || (tail -20 /tmp/apt.log; false)", 600)
    disk.rename(ready)
    return ready


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawTextHelpFormatter)
    parser.add_argument("--work", type=pathlib.Path, required=True, help="directory of the disks")
    parser.add_argument("stage", type=pathlib.Path, help="result of DESTDIR=STAGE cmake --install")
    options = parser.parse_args()
    options.work.mkdir(parents=True, exist_ok=True)
    ready = prepare(options.work)
    overlay = options.work / "run.qcow2"
    overlay.unlink(missing_ok=True)
    subprocess.run(["qemu-img", "create", "-q", "-f", "qcow2", "-F", "qcow2", "-b", ready.resolve(), overlay], check=True)
    shares = {"stage": options.stage.resolve(), "tests": pathlib.Path(__file__).resolve().parent}
    code = 0
    try:
        with Machine(overlay, shares) as machine:
            machine.login()
            mount = "; ".join(f"mkdir -p /mnt/{tag} && mount -t 9p -o trans=virtio,ro {tag} /mnt/{tag}" for tag in shares)
            machine.run(mount, 20)
            machine.run("cp -r --preserve=mode /mnt/stage/. / && systemctl daemon-reload && systemctl reload dbus", 60)
            text, code = machine.run("bash /mnt/tests/scenarios.sh before 2>&1", 240, check=False)
            print(text, flush=True)
            machine.send("sync; reboot")
            machine.login()
            machine.run(mount, 20)
            text, after = machine.run("bash /mnt/tests/scenarios.sh after 2>&1", 120, check=False)
            print(text)
            code = code or after
    finally:
        overlay.unlink(missing_ok=True)
    return code


if __name__ == "__main__":
    sys.exit(main())
