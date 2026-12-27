# Shortcuts for the usual CMake commands. Run "make help" for the list.
BUILD_DIR  ?= build
BUILD_TYPE ?= Release
JOBS       ?= $(shell nproc)
CMAKE_ARGS ?=
IMAGE      ?= debian:12
# Pages without process names, addresses or messages of the computer.
SCREENS    ?= overview audit scheduler memory tuning modules
VM_DIR     ?= $(HOME)/.cache/linux-kernel-explorer-vm

.DEFAULT_GOAL := build
.PHONY: help configure build test sanitize coverage screenshots format lint container simulation pdf translations doc install uninstall clean

help: ## Show this help
	@awk -F ':.*## ' '/^[a-z-]+:.*## / { printf "  %-20s %s\n", $$1, $$2 }' $(MAKEFILE_LIST)

configure: ## Generate the build system
	cmake -S . -B $(BUILD_DIR) -DCMAKE_BUILD_TYPE=$(BUILD_TYPE) $(CMAKE_ARGS)

build: configure ## Build the programs and the tests
	cmake --build $(BUILD_DIR) --parallel $(JOBS)

test: build ## Run every test
	ctest --test-dir $(BUILD_DIR) --parallel $(JOBS) --output-on-failure

sanitize: ## Run the tests with AddressSanitizer and UBSan
	$(MAKE) test BUILD_DIR=$(BUILD_DIR)-asan BUILD_TYPE=Debug CMAKE_ARGS=-DLKE_SANITIZERS=ON

coverage: ## Measure the test coverage (needs lcov)
	$(MAKE) test BUILD_DIR=$(BUILD_DIR)-coverage BUILD_TYPE=Debug CMAKE_ARGS=-DLKE_COVERAGE=ON
	lcov --quiet --capture --directory $(BUILD_DIR)-coverage --output-file $(BUILD_DIR)-coverage/all.info
	lcov --extract $(BUILD_DIR)-coverage/all.info '$(CURDIR)/src/*' --output-file $(BUILD_DIR)-coverage/src.info

screenshots: configure ## Regenerate docs/images
	cmake --build $(BUILD_DIR) --parallel $(JOBS) --target screenshots
	$(BUILD_DIR)/tests/screenshots docs/images en $(SCREENS)

format: ## Format the C++ sources
	clang-format -i $$(find src tests -name '*.cpp' -o -name '*.h')

lint: ## Check the shell scripts
	shellcheck -x -S warning scripts/install.sh scripts/uninstall.sh \
		tests/scripts/test_*.sh tests/simulation/*.sh

container: ## Full installation cycle in a container (IMAGE=debian:12)
	tests/scripts/test_container.sh $(IMAGE)

simulation: ## Test the privileged helper in a virtual machine (needs QEMU and KVM)
	cmake -S . -B $(BUILD_DIR)-vm -DCMAKE_BUILD_TYPE=Release -DCMAKE_INSTALL_PREFIX=/usr/local -DLKE_BUILD_TESTS=OFF $(CMAKE_ARGS)
	cmake --build $(BUILD_DIR)-vm --parallel $(JOBS)
	DESTDIR=$(CURDIR)/$(BUILD_DIR)-vm/stage cmake --install $(BUILD_DIR)-vm
	tests/simulation/vm.py --work $(VM_DIR) $(BUILD_DIR)-vm/stage

pdf: ## Build docs/architecture.pdf
	tools/markdown-to-pdf.py docs/architecture.md docs/architecture.pdf

translations: ## Extract the new texts and verify the languages
	tools/translations.py update
	tools/translations.py check

doc: ## Build the reference of the classes (needs Doxygen)
	doxygen docs/Doxyfile

install: ## Install the dependencies and the program
	scripts/install.sh

uninstall: ## Undo the installation
	scripts/uninstall.sh

clean: ## Delete the build directories
	rm -rf $(BUILD_DIR) $(BUILD_DIR)-vm $(BUILD_DIR)-asan $(BUILD_DIR)-coverage
