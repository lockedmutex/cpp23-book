# Getting Comfortable with xmake

Compiling a single file works for tiny experiments, but real programs quickly grow to multiple source files, header directories, tests, debug builds, release builds, and external libraries. **xmake** is the single build system we use throughout this book to handle all of that cleanly.

If you have used Rust's `cargo`, xmake will feel familiar right away. Its configuration lives in a short, readable Lua file named `xmake.lua`.

## Everyday xmake Commands

Here is the core workflow you will use in every chapter:

| Command | What it does |
| :--- | :--- |
| `xmake create -l c++ my_app` | Creates a new C++ project folder with `src/main.cpp` and `xmake.lua` |
| `xmake` | Builds the project (same as `xmake build`) |
| `xmake run` | Runs the default binary target |
| `xmake run my_app arg1 arg2` | Runs a specific target and passes command-line arguments |
| `xmake f -m debug` | Switches build mode to **debug** (fast compile, debug symbols, no optimizations) |
| `xmake f -m release` | Switches build mode to **release** (optimized for speed, stripped symbols) |
| `xmake run -d my_app` | Launches the target inside your debugger (`gdb` or `lldb`) |
| `xmake clean` | Deletes built artifacts for the current project |
| `xmake -v` | Shows the exact compiler and linker commands xmake runs |
| `xmake -r -v` | Forces a full rebuild and prints every command |
| `xmake project -k compile_commands` | Generates `compile_commands.json` for editors and `clangd` |

> **Tip:** `xmake f` is short for `xmake config`. Running `xmake f -m release` saves the mode, so subsequent `xmake` and `xmake run` calls stay in release mode until you switch back with `xmake f -m debug`.

## Reading `xmake.lua` Line by Line

Let's look at the standard `xmake.lua` we use for C++23 projects in this book:

```lua
set_project("my_app")
set_languages("cxx23")
set_warnings("all")

add_rules("mode.debug", "mode.release", "mode.asan", "mode.ubsan")

target("my_app")
    set_kind("binary")
    add_files("src/*.cpp")
    add_includedirs("include")
```

Each line has a clear job:

- `set_project("my_app")` names the project.
- `set_languages("cxx23")` tells xmake to select ISO C++23 (`-std=c++23` on GCC/Clang). Note that `cxx23` requests the strict standard rather than compiler-specific extensions (`gnuxx23`).
- `set_warnings("all")` turns on standard compiler warnings so the compiler helps catch bugs early. (Other built-in levels include `"none"`, `"less"`, `"more"`, and `"error"` to treat warnings as errors.)
- `add_rules("mode.debug", "mode.release", "mode.asan", "mode.ubsan")` enables switchable build modes: debug, release, AddressSanitizer, and UndefinedBehaviorSanitizer.
- `target("my_app")` defines something xmake builds.
- `set_kind("binary")` says the target produces an executable program (other common kinds are `"static"` and `"shared"` for libraries).
- `add_files("src/*.cpp")` tells xmake which source files belong to this target.
- `add_includedirs("include")` tells the compiler where to look for your header files (`.hpp`).

### Extra Strict Warnings for Learning

When you want extra-strict checks against subtle bugs like implicit narrowing conversions (`double` → `int`), add compiler flags right inside `xmake.lua`:

```lua
target("my_app")
    set_kind("binary")
    add_files("src/*.cpp")
    add_cxxflags("-Wextra", "-Wpedantic", "-Wconversion", {tools = {"gcc", "clang"}})
```

Notice `{tools = {"gcc", "clang"}}` keeps the file portable if someone opens your project with MSVC on Windows.

## Debug vs. Release Builds

By default, **debug** builds (`mode.debug`) disable optimizations and embed debug symbols so you can step through lines in a debugger and get accurate crash traces.

When you want to measure performance or ship a final program, switch to **release** mode (`mode.release`):

```sh
xmake f -m release
xmake
xmake run
```

Release mode turns on aggressive compiler optimizations, allowing modern C++23 abstractions like ranges, lambdas, and `std::span` to compile down to very fast machine code.

## Working with Multiple Targets

A single `xmake.lua` can hold more than one target—for example, a reusable library, your main app, and your tests:

```lua
set_languages("cxx23")
set_warnings("all")
add_rules("mode.debug", "mode.release")

target("mathlib")
    set_kind("static")
    add_files("src/math.cpp")
    add_includedirs("include", {public = true})

target("app")
    set_kind("binary")
    add_deps("mathlib")
    add_files("src/main.cpp")
```

Here `app` declares `add_deps("mathlib")`, so xmake automatically builds `mathlib` first, shares its public `include/` directory with `app`, and links it in. You can build or run a single target with `xmake build app` and `xmake run app`.

## Passing Arguments and Adding Packages

To pass command-line arguments to your program, put them after the target name:

```sh
xmake run app hello notes.txt
```

And if a project needs a third-party C++ library (such as Catch2 for unit tests or TBB for parallel algorithms), xmake includes a built-in package manager:

```lua
add_requires("catch2")

target("tests")
    set_kind("binary")
    add_files("tests/*.cpp")
    add_packages("catch2")
```

xmake downloads, builds, caches, and links `catch2` automatically when you run `xmake`.

## Debugging with xmake

First switch to debug mode and rebuild, then launch under your debugger:

```sh
xmake f -m debug
xmake
xmake run -d my_app
```

If you prefer a specific debugger such as `gdb`, configure it once with `xmake f --debugger=gdb`.

Now that you know how to drive xmake, let's peek under the hood and see *how* C++ turns your source files into an executable.
