# Security

## Report a vulnerability

Use the private report of GitHub: *Security*, then *Report a vulnerability*, on
<https://github.com/thierryg/linux-kernel-explorer>. Do not open a public issue.

## Model

- `linux-kernel-explorer` and `lke-cli` run with the rights of the user. Do not start the
  graphical program as root.
- `lke-helperd` runs as root in a systemd sandbox, only on demand. polkit authorizes each
  request. The list of requests is in [docs/dbus-api.md](docs/dbus-api.md).
- The helper never runs a shell, never reads a path outside of a closed list, and refuses the
  sysctl parameters that start programs as root.

These problems are vulnerabilities: a request accepted without authorization, a setting that
gives root rights to a user, a file read or written outside of the lists.

This is not one: an administrator who types the password and chooses a dangerous value. The
risk is shown, and the change can be undone.

The threats and the protections are in chapter 9 of [docs/architecture.md](docs/architecture.md).
