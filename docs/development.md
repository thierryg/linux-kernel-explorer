# Development

## Build

```sh
scripts/install.sh --deps-only
make                              # release build in ./build
make BUILD_DIR=/tmp/lke           # outside of the sources, much faster on a network file system
```

`make help` lists every target. The CMake options are `LKE_BUILD_TESTS`,
`LKE_WARNINGS_AS_ERRORS`, `LKE_SANITIZERS` and `LKE_COVERAGE`.

## Tests

| Command | Content | Duration |
|---|---|---|
| `make test` | Unit, helper, interface, scripts, translations, private namespace | Seconds, after the build |
| `make sanitize` | The same tests with AddressSanitizer and UBSan | Minutes |
| `make container IMAGE=fedora:latest` | Installation, use and removal. Needs Docker | Minutes |
| `make simulation` | Real root in a virtual machine: polkit, systemd, eBPF, ftrace, modules, reboot. Needs QEMU, KVM and 1 GB of disk | Minutes |
| `make lint` | shellcheck | Seconds |

No test changes the kernel of your computer. A test that needs root works in a private
namespace, a container or a virtual machine.

Rules for the tests:

- A parser is tested with text copied from a real kernel, and with empty and truncated text.
- A privileged request has a test of its refusal.
- A rule has a test on each side of its threshold.

## Conventions

- C++23, limited to what GCC 12 provides. Format: `.clang-format`.
- Expected failures return `Result<T>`. No exception crosses a module.
- The comments explain why, not what. Public classes have a Doxygen comment.
- No `system()` and no shell: programs are started with a list of arguments.
- Data that comes from the kernel or from a user is never trusted: missing, truncated or
  huge content must not stop the program.
- Documentation and source texts are in US technical English.

`make doc` builds the class reference in `build/doc` (Doxygen).

## Translations

```sh
make translations                             # extract the new texts, verify
tools/translations.py export fr missing.json  # texts without translation
tools/translations.py import fr missing.json
```

A test fails when a language is incomplete, or when a placeholder such as `%1` is lost.

## Documentation

`make pdf` converts `docs/architecture.md`. The converter draws the Mermaid diagrams itself,
with ReportLab and Graphviz, and refuses a syntax that it does not know.

`make screenshots` draws `docs/images` with the data of your computer. The default list only
contains pages without process names, addresses or log messages. Look at the images before
you publish them.
