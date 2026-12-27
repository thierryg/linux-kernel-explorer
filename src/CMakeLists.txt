# Domain: ports, collectors, analysis and tuning. No graphics.
file(GLOB LKE_CORE_SOURCES CONFIGURE_DEPENDS core/*.cpp core/*.h collect/*.cpp collect/*.h analyze/*.cpp analyze/*.h tuning/*.cpp tuning/*.h)
add_library(lke_core STATIC ${LKE_CORE_SOURCES} ${CMAKE_SOURCE_DIR}/data/catalog.qrc)
target_include_directories(lke_core PUBLIC ${CMAKE_CURRENT_SOURCE_DIR})
target_link_libraries(lke_core PUBLIC Qt6::Core lke_options PRIVATE ${LKE_SQLITE})
target_precompile_headers(lke_core PRIVATE <QtCore> <expected> <memory>)

# Requests of the privileged helper, and their transport.
add_library(lke_helper STATIC helper/Requests.cpp helper/Requests.h helper/BusService.cpp helper/BusService.h
  helper/PolkitAuthorizer.cpp helper/PolkitAuthorizer.h client/DbusClient.cpp client/DbusClient.h)
target_link_libraries(lke_helper PUBLIC lke_core Qt6::DBus)

add_executable(lke-helperd helper/main.cpp)
target_link_libraries(lke-helperd PRIVATE lke_helper)

add_executable(lke-cli cli/main.cpp)
target_link_libraries(lke-cli PRIVATE lke_helper)

# Graphical interface. The translations and the icons are compiled into it.
file(GLOB LKE_TRANSLATIONS CONFIGURE_DEPENDS ${CMAKE_SOURCE_DIR}/translations/*.ts)
set(LKE_QM_ENTRIES "")
foreach(translation ${LKE_TRANSLATIONS})
  get_filename_component(name ${translation} NAME_WE)
  string(APPEND LKE_QM_ENTRIES "    <file alias=\"${name}.qm\">${CMAKE_CURRENT_BINARY_DIR}/${name}.qm</file>\n")
endforeach()
file(CONFIGURE OUTPUT translations.qrc CONTENT
  "<RCC>\n  <qresource prefix=\"/i18n\">\n@LKE_QM_ENTRIES@  </qresource>\n</RCC>\n" @ONLY)
qt_add_translation(LKE_QM_FILES ${LKE_TRANSLATIONS} OPTIONS -silent)

file(GLOB_RECURSE LKE_GUI_SOURCES CONFIGURE_DEPENDS gui/*.cpp gui/*.h)
add_library(lke_gui STATIC ${LKE_GUI_SOURCES} ${LKE_QM_FILES} ${CMAKE_CURRENT_BINARY_DIR}/translations.qrc ${CMAKE_SOURCE_DIR}/data/resources.qrc)
target_link_libraries(lke_gui PUBLIC lke_helper Qt6::Widgets Qt6::Concurrent Qt6::Svg Qt6::Network)
target_precompile_headers(lke_gui PRIVATE <QtCore> <QtWidgets> <expected> <memory>)

add_executable(linux-kernel-explorer app/main.cpp)
target_link_libraries(linux-kernel-explorer PRIVATE lke_gui)

install(TARGETS linux-kernel-explorer lke-cli DESTINATION ${CMAKE_INSTALL_BINDIR})
install(TARGETS lke-helperd DESTINATION ${CMAKE_INSTALL_LIBEXECDIR})
