# Building Projects with CMake and xmake

Compiling a single `.cpp` file by hand works for tiny experiments, but real projects have multiple source files, third-party dependencies, and debug vs. release builds. Unlike Rust (which ships with `cargo`), C++ uses external build systems. Two widely used modern choices are **CMake** and **xmake**.

## Minimal CMake Setup

Create a `CMakeLists.txt` next to `main.cpp`:

```cmake
cmake_minimum_required(VERSION 3.28)
project(hello_world LANGUAGES CXX)

set(CMAKE_CXX_STANDARD 23)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)

add_executable(hello_world main.cpp)
target_compile_options(hello_world PRIVATE -Wall -Wextra -Wpedantic)
```

Configure and build from your terminal:

```zsh
cmake -B build
cmake --build build
./build/hello_world
```

Setting `CMAKE_CXX_STANDARD_REQUIRED ON` ensures CMake fails loudly if the compiler does not support C++23 instead of silently falling back to an older standard. Setting `CMAKE_CXX_EXTENSIONS OFF` passes `-std=c++23` rather than `-std=gnu++23`.

## Minimal xmake Setup

If you prefer a faster, Cargo-like workflow with Lua configuration, create an `xmake.lua`:

```lua
set_project("hello_world")
set_languages("cxx23")
add_rules("mode.debug", "mode.release")

target("hello_world")
	set_kind("binary")
	add_files("src/*.cpp")
	add_cxxflags("-Wall", "-Wextra", "-Wpedantic")
```

Build and run with:

```zsh
xmake
xmake run
```

To build an optimized release binary:

```zsh
xmake f -m release
xmake
```

## Debug vs. Release Builds

By default, compilers generate unoptimized binaries (`-O0`) that compile quickly and preserve debugging symbols (`-g`). For benchmarking or production releases, enable optimizations (`-O2` or `-O3`), which allow the compiler to inline abstractions like ranges, lambdas, and `std::span` down to tight machine instructions.
