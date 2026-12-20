# Hello, World!

Let's write your first C++23 program. Create a directory for your project and a file named `main.cpp`:

```zsh
mkdir -p hello_world
cd hello_world
```

Put the following code into `main.cpp`:

```cpp
#include <print>

int main() {
	std::println("Hello, world!");
}
```

Compile and run it:

```zsh
g++ -std=c++23 -Wall -Wextra main.cpp -o hello_world
./hello_world
```

You should see `Hello, world!` printed to your terminal.

## Anatomy of a C++23 Program

Let's break down every piece of this small program:

1. `#include <print>` brings in the C++23 formatted output header. Prior to C++23, C++ programmers used `#include <iostream>` with `std::cout << "Hello, world!\n";` or C's `printf`. The `<print>` header combines the type safety of C++ with the speed and clarity of format strings.
2. `int main()` is the entry point of every standalone C++ program. The operating system calls `main` when the executable starts. Returning `0` signals success to the OS; in C++, if control reaches the closing brace `}` of `main` without an explicit `return`, the compiler implicitly returns `0`.
3. `std::println("Hello, world!");` writes the formatted string followed by a newline to standard output. Notice the `std::` prefix: everything in the C++ Standard Library lives inside the `std` namespace to avoid name collisions with your own functions.

## Formatting Values with `std::println`

`std::println` uses curly braces `{}` as placeholders, checked at **compile time**:

```cpp
#include <print>

int main() {
	int year = 2023;
	std::println("Welcome to C++{}!", year);
	std::println("Pi to 3 decimals: {:.3f}", 3.14159265);
}
```

If you accidentally pass the wrong number of arguments or an invalid format specifier like `{:d}` for a floating-point number, the compiler rejects the program immediately instead of crashing at runtime.

## Using `import std;` (C++23 Standard Library Module)

C++23 also introduces the standard library module `std`. On toolchains configured for C++23 modules, the same program becomes:

```cpp
import std;

int main() {
	std::println("Hello from import std!");
}
```

`import std;` makes the entire standard library available without textual header inclusion, which dramatically speeds up compilation on large projects. Because module build configuration varies across build systems today, this book shows explicit `#include <...>` headers in examples so you can compile every listing with a single command, while Chapter 7 explains how to set up and use modules in full.
