# How C++ Compilation Works (with xmake)

In many scripting languages, you write code and run it immediately. C++ is different: your source code goes through a short assembly line before it becomes a program your operating system can run. Knowing these stages makes compiler errors—and especially *linker* errors—much less mysterious.

## The Four Stages of Building a C++ Program

When you run `xmake`, it guides your code through four steps:

```text
  .cpp + .hpp
       │
       ▼
1. Preprocessor   ── expands #include, #define, and #if
       │
       ▼
2. Compiler       ── checks C++ rules, optimizes, outputs assembly
       │
       ▼
3. Assembler      ── converts assembly into an object file (.o / .obj)
       │
       ▼
4. Linker         ── combines object files + libraries into an executable
```

Let's look at each step in plain English:

1. **Preprocessing**: Before checking any C++ syntax, the preprocessor handles lines starting with `#`. For example, `#include <print>` literally inserts the declarations from `<print>` into that file. The combined result for a single `.cpp` file is called a **translation unit**.
2. **Compilation**: The compiler reads one translation unit at a time, checks that your code obeys C++23's type and syntax rules, and translates it into low-level instructions. If you make a typo, pass the wrong type, or forget a semicolon, this is where you see a **compiler error**.
3. **Assembling**: The assembler turns those instructions into binary machine code saved in an **object file** (`main.cpp` → `main.o` on Linux/macOS, or `main.obj` on Windows).
4. **Linking**: The **linker** gathers every object file—plus the C++ Standard Library and any external libraries you added—and connects every function *call* to its actual *definition* to produce your final executable.

## Watch xmake Do It with `xmake -v`

You don't have to take our word for it—xmake will happily show you the exact compiler and linker commands it runs!

Create a tiny two-file project to try it out. Suppose you have:

```text
greeter
├── include
│   └── greet.hpp
├── src
│   ├── greet.cpp
│   └── main.cpp
└── xmake.lua
```

Put the declaration in `include/greet.hpp`:

```cpp
#pragma once
#include <string_view>

void greet(std::string_view name);
```

Put the definition in `src/greet.cpp`:

```cpp
#include "greet.hpp"
#include <print>

void greet(std::string_view name) {
    std::println("Hello, {}!", name);
}
```

Put `main` in `src/main.cpp`:

```cpp
#include "greet.hpp"

int main() {
    greet("xmake");
}
```

And use this `xmake.lua`:

```lua
set_languages("cxx23")
set_warnings("all")
add_rules("mode.debug", "mode.release")

target("greeter")
    set_kind("binary")
    add_files("src/*.cpp")
    add_includedirs("include")
```

Now force a verbose rebuild:

```sh
xmake -r -v
```

Look closely at the output. You will see **three** distinct steps:

1. One compile command for `src/greet.cpp` (producing an object file `greet.cpp.o`).
2. One compile command for `src/main.cpp` (producing `main.cpp.o`).
3. One link command that combines `greet.cpp.o` and `main.cpp.o` into the `greeter` binary!

Now edit only `src/main.cpp` and run `xmake -v` again (without `-r`). Notice that xmake **only recompiles `main.cpp`** and re-links—it skips `greet.cpp` because it didn't change. That is called an **incremental build**, and it is why splitting code into separate files keeps large projects fast to build.

## Declarations vs. Definitions (Compiler vs. Linker Errors)

Understanding compilation immediately explains the two most common kinds of build errors:

- **Compiler error (`undeclared identifier`)**: `main.cpp` tried to call `greet(...)`, but the compiler never saw its *declaration*. Fix: make sure `#include "greet.hpp"` is present and `add_includedirs("include")` is in `xmake.lua`.
- **Linker error (`undefined reference to greet(...)`)**: The compiler *did* see the declaration in `greet.hpp`, so `main.cpp` compiled cleanly—but the linker couldn't find the *definition*. Fix: make sure `src/greet.cpp` is included in `add_files("src/*.cpp")` in `xmake.lua` and that the signature matches exactly.
- **Duplicate definition error (`multiple definition of ...`)**: Two `.cpp` files both contain a non-`inline` definition of the same function (often because someone put a regular function body inside a `.hpp` header). Fix: keep only declarations in `.hpp` files and definitions in `.cpp` files (or mark small header helpers `inline`).

## Static vs. Shared Libraries

When you set `set_kind("static")` or `set_kind("shared")` in `xmake.lua`, xmake packages your object files into a library instead of an executable:

- A **static library** (`.a` / `.lib`) is copied directly into every executable that links against it. You get a single self-contained binary.
- A **shared library** (`.so` / `.dylib` / `.dll`) stays in its own file and is loaded when the program runs, letting multiple programs share one copy.

## System Libraries and Extra Link Flags

Sometimes a C++23 feature needs an extra library linked on a specific platform—for example, `<stacktrace>` on GCC/libstdc++ uses `stdc++exp`. With xmake, you declare that cleanly inside the target:

```lua
target("trace_demo")
    set_kind("binary")
    add_files("src/*.cpp")
    add_syslinks("stdc++exp")
```

With that mental model of preprocessing, compiling, assembling, and linking in place, you are ready to build your first real C++23 program: a guessing game!
