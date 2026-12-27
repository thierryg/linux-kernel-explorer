cmake_minimum_required(VERSION 3.22)

include(cmake/SelectCompiler.cmake)

project(linux-kernel-explorer
  VERSION 1.0.0
  DESCRIPTION "Observability, analysis and tuning of the Linux kernel"
  LANGUAGES CXX)

option(LKE_BUILD_TESTS "Build the unit, GUI and script tests" ON)
option(LKE_WARNINGS_AS_ERRORS "Treat compiler warnings as errors" OFF)
option(LKE_SANITIZERS "Enable AddressSanitizer and UndefinedBehaviorSanitizer" OFF)
option(LKE_COVERAGE "Instrument the code for gcov/lcov" OFF)

set(CMAKE_CXX_STANDARD 23)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)
set(CMAKE_AUTOMOC ON)
set(CMAKE_AUTORCC ON)
set(CMAKE_EXPORT_COMPILE_COMMANDS ON)

if(NOT CMAKE_BUILD_TYPE AND NOT CMAKE_CONFIGURATION_TYPES)
  set(CMAKE_BUILD_TYPE Release CACHE STRING "Build type" FORCE)
endif()

include(GNUInstallDirs)
include(CheckCXXSourceCompiles)

set(CMAKE_REQUIRED_FLAGS "${CMAKE_CXX23_STANDARD_COMPILE_OPTION}")
check_cxx_source_compiles("
  #include <expected>
  int main() { std::expected<int, int> v = 0; return *v; }" LKE_HAS_EXPECTED)
unset(CMAKE_REQUIRED_FLAGS)
if(NOT LKE_HAS_EXPECTED)
  message(FATAL_ERROR
    "The C++ compiler does not provide std::expected. Use GCC 12 or later "
    "(for example: cmake -DCMAKE_CXX_COMPILER=g++-12).")
endif()

find_package(Qt6 6.2 REQUIRED COMPONENTS Core DBus Gui Widgets Concurrent Network Svg LinguistTools)
find_package(SQLite3 REQUIRED)
set(LKE_SQLITE SQLite::SQLite3)
if(TARGET SQLite3::SQLite3) # Name used since CMake 4.3.
  set(LKE_SQLITE SQLite3::SQLite3)
endif()

add_library(lke_options INTERFACE)
target_compile_options(lke_options INTERFACE
  -Wall -Wextra -Wpedantic -Wshadow -Wconversion -Wnon-virtual-dtor -Woverloaded-virtual
  $<$<BOOL:${LKE_WARNINGS_AS_ERRORS}>:-Werror>
  $<$<BOOL:${LKE_SANITIZERS}>:-fsanitize=address,undefined -fno-omit-frame-pointer>
  $<$<BOOL:${LKE_COVERAGE}>:--coverage -O0>
  -fstack-protector-strong)
target_compile_definitions(lke_options INTERFACE
  LKE_VERSION="${PROJECT_VERSION}" QT_NO_CAST_TO_ASCII
  $<$<AND:$<CONFIG:Release>,$<NOT:$<BOOL:${LKE_SANITIZERS}>>>:_FORTIFY_SOURCE=2>)
target_link_options(lke_options INTERFACE
  -Wl,-z,relro,-z,now
  $<$<BOOL:${LKE_SANITIZERS}>:-fsanitize=address,undefined>
  $<$<BOOL:${LKE_COVERAGE}>:--coverage>)

add_subdirectory(src)

if(LKE_BUILD_TESTS AND EXISTS ${CMAKE_CURRENT_SOURCE_DIR}/tests/CMakeLists.txt)
  enable_testing()
  add_subdirectory(tests)
endif()

install(FILES data/linux-kernel-explorer.desktop DESTINATION ${CMAKE_INSTALL_DATADIR}/applications)
install(FILES data/icons/linux-kernel-explorer.svg DESTINATION ${CMAKE_INSTALL_DATADIR}/icons/hicolor/scalable/apps)
install(FILES data/icons/linux-kernel-explorer.png DESTINATION ${CMAKE_INSTALL_DATADIR}/icons/hicolor/256x256/apps)
install(FILES LICENSE THIRD-PARTY.md README.md DESTINATION ${CMAKE_INSTALL_DATADIR}/doc/linux-kernel-explorer OPTIONAL)

# D-Bus, polkit and systemd only read fixed directories, so these paths do not depend on
# the prefix. Without systemd, the bus starts the helper itself.
set(LKE_HELPER_PATH "${CMAKE_INSTALL_FULL_LIBEXECDIR}/lke-helperd")
foreach(file io.github.thierryg.LinuxKernelExplorer1.service lke-helperd.service)
  configure_file(data/integration/${file}.in ${CMAKE_BINARY_DIR}/integration/${file} @ONLY)
endforeach()
install(FILES data/integration/io.github.thierryg.LinuxKernelExplorer1.conf DESTINATION /usr/share/dbus-1/system.d)
install(FILES data/integration/io.github.thierryg.linuxkernelexplorer.policy DESTINATION /usr/share/polkit-1/actions)
install(FILES ${CMAKE_BINARY_DIR}/integration/io.github.thierryg.LinuxKernelExplorer1.service DESTINATION /usr/share/dbus-1/system-services)
install(FILES ${CMAKE_BINARY_DIR}/integration/lke-helperd.service DESTINATION /etc/systemd/system)
