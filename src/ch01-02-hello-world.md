# Hello, World!

Now that you have a compiler and xmake installed, let's write and run your first C++23 program.

## Creating the Project

Open a terminal and ask xmake to create a new project called `hello_world`:

```sh
xmake create -l c++ hello_world
cd hello_world
```

This creates a small folder with a `src/main.cpp` file and an `xmake.lua` configuration file:

```text
hello_world
├── src
│   └── main.cpp
└── xmake.lua
```

We will explore `xmake.lua` in detail in the very next section. For now, replace the contents of `xmake.lua` with:

```lua
add_rules("mode.debug", "mode.release")
set_languages("cxx23")
set_warnings("all")

target("hello_world")
    set_kind("binary")
    add_files("src/*.cpp")
```

Notice `set_languages("cxx23")`—that tells xmake to compile our code using the ISO C++23 standard.

Next, open `src/main.cpp` and replace its contents with:

```cpp
#include <print>

int main() {
    std::println("Hello, world!");
}
```

## Building and Running

From inside the `hello_world` directory, run:

```sh
xmake
xmake run
```

You should see `Hello, world!` printed in your terminal. Running `xmake` compiles your code, and `xmake run` launches the resulting program.

## Anatomy of a C++23 Program

Let's review each piece of this small program:

1. `#include <print>` brings in the C++23 formatted output header. Older C++ tutorials use `#include <iostream>` with `std::cout << "Hello, world!\n";` or C's `printf`. `<print>` gives you the readability of format strings *and* compile-time type safety.
2. `int main()` is the entry point of every standalone C++ program. The operating system calls `main` when the program starts. Returning `0` means "success"; in `main`, if execution reaches the closing brace `}` without a `return` statement, C++ automatically returns `0`.
3. `std::println("Hello, world!");` prints the text followed by a newline. The `std::` prefix says `println` lives inside the **standard library namespace** (`std`), which prevents clashes with names you invent in your own code.
4. Statements end with a semicolon (`;`).

## Formatting Values with `std::println`

`std::println` uses curly braces `{}` as placeholders. The compiler checks those placeholders **before your program even runs**:

```cpp
#include <print>

int main() {
    int year = 2023;
    std::println("Welcome to C++{}!", year);
    std::println("Pi to 3 decimals: {:.3f}", 3.14159265);
}
```

If you accidentally pass the wrong number of arguments or use an invalid format specifier—like `{:d}` for a floating-point number—the build stops with a clear compiler error instead of misbehaving at runtime.

## A Quick Peek at `import std;`

C++23 also introduces the standard library module `std`:

```cpp
import std;

int main() {
    std::println("Hello from import std!");
}
```

`import std;` makes the whole standard library available without copying and reparsing header files, which can speed up builds on large projects. This book uses explicit `#include <...>` headers in most examples because they clearly show which header owns each type and work across the widest set of compilers. In Chapter 7, you will see how to configure xmake for both your own modules and `import std;`.

Next, let's get thoroughly comfortable with **xmake** itself.
