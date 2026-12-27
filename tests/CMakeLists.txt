# GoogleTest and GoogleMock: installed package, distribution sources, then download.
find_package(GTest QUIET)
if(NOT TARGET GTest::gmock)
  if(EXISTS /usr/src/googletest/CMakeLists.txt)
    set(INSTALL_GTEST OFF CACHE BOOL "" FORCE)
    add_subdirectory(/usr/src/googletest ${CMAKE_BINARY_DIR}/googletest EXCLUDE_FROM_ALL)
  else()
    include(FetchContent)
    set(INSTALL_GTEST OFF CACHE BOOL "" FORCE)
    FetchContent_Declare(googletest
      URL https://github.com/google/googletest/archive/refs/tags/v1.14.0.tar.gz)
    FetchContent_MakeAvailable(googletest)
  endif()
  set(LKE_GMOCK gmock)
else()
  set(LKE_GMOCK GTest::gmock)
endif()

find_package(Qt6 REQUIRED COMPONENTS Test)

# Each suite is one CTest test, cut in parts that run at the same time. Starting a
# program for each test would be much slower than the tests themselves.
function(lke_add_test name)
  cmake_parse_arguments(ARG "" "SHARDS" "SOURCES;LIBRARIES" ${ARGN})
  if(NOT ARG_SHARDS)
    set(ARG_SHARDS 1)
  endif()
  add_executable(${name} ${ARG_SOURCES})
  target_include_directories(${name} PRIVATE ${CMAKE_CURRENT_SOURCE_DIR})
  target_compile_definitions(${name} PRIVATE LKE_SOURCE_DATA="${PROJECT_SOURCE_DIR}/data")
  target_link_libraries(${name} PRIVATE ${ARG_LIBRARIES} Qt6::Test ${LKE_GMOCK})
  math(EXPR last "${ARG_SHARDS} - 1")
  foreach(shard RANGE ${last})
    add_test(NAME ${name}.${shard} COMMAND ${name} --gtest_brief=1)
    set_tests_properties(${name}.${shard} PROPERTIES TIMEOUT 60
      ENVIRONMENT "QT_QPA_PLATFORM=offscreen;${LKE_TEST_TMP};GTEST_TOTAL_SHARDS=${ARG_SHARDS};GTEST_SHARD_INDEX=${shard}")
  endforeach()
endfunction()

# The temporary files stay in memory: the journal is written synchronously, so
# the same tests are much slower on a disk.
if(IS_DIRECTORY /dev/shm)
  set(LKE_TEST_TMP "TMPDIR=/dev/shm")
endif()

foreach(suite core metrics processes system analysis tuning helper)
  lke_add_test(test_${suite} SOURCES unit/test_${suite}.cpp unit/main.cpp LIBRARIES lke_helper)
endforeach()
lke_add_test(test_gui SHARDS 4 SOURCES gui/test_gui.cpp gui/main.cpp LIBRARIES lke_gui)

# Images of the documentation: "make screenshots".
add_executable(screenshots EXCLUDE_FROM_ALL gui/screenshots.cpp)
target_link_libraries(screenshots PRIVATE lke_gui)

add_test(NAME scripts COMMAND bash ${CMAKE_CURRENT_SOURCE_DIR}/scripts/test_scripts.sh ${PROJECT_SOURCE_DIR})
find_package(Python3 COMPONENTS Interpreter)
if(Python3_FOUND)
  add_test(NAME translations COMMAND ${Python3_EXECUTABLE} -I ${PROJECT_SOURCE_DIR}/tools/translations.py check)
endif()

# The complete path of a change: command line, bus, helper, kernel. It runs in private
# namespaces, so the settings of the computer are not touched.
add_test(NAME namespace COMMAND bash ${CMAKE_CURRENT_SOURCE_DIR}/scripts/test_namespace.sh
  $<TARGET_FILE:lke-cli> $<TARGET_FILE:lke-helperd>)
set_tests_properties(namespace PROPERTIES SKIP_RETURN_CODE 77 TIMEOUT 60)
