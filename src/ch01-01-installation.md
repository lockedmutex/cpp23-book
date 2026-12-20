# Installation and Toolchains

To compile C++23 code, you need a recent compiler and its matching standard library implementation:

| Compiler | Recommended Version | Standard Library | Flag |
| :--- | :--- | :--- | :--- |
| GCC (`g++`) | GCC 14+ (GCC 15/16 ideal) | `libstdc++` | `-std=c++23` |
| Clang (`clang++`) | Clang 18+ | `libc++` or `libstdc++` | `-std=c++23` |
| MSVC (`cl.exe`) | Visual Studio 2022 17.10+ | Microsoft STL | `/std:c++latest` or `/std:c++23preview` |

## Checking Your Compiler

Open your terminal and check the installed version:

```zsh
g++ --version
clang++ --version
```

You should see a version number such as `g++ 14.2.0` or `clang version 19.1.0`. If your system compiler is older than GCC 14 or Clang 18, some C++23 library headers like `<print>`, `<expected>`, `<mdspan>`, or `<generator>` may be missing or incomplete.

## Recommended Warning Flags

The C++ compiler is your first line of defense against subtle bugs. Throughout this book, compile with strict warnings enabled:

```zsh
g++ -std=c++23 -Wall -Wextra -Wpedantic -Wconversion main.cpp -o main
```

- `-std=c++23` selects the ISO C++23 language and library standard.
- `-Wall -Wextra` enables the core set of warnings for suspicious constructs.
- `-Wpedantic` rejects non-standard compiler extensions so your code stays portable.
- `-Wconversion` catches implicit narrowing conversions (such as assigning a `double` to an `int`).
