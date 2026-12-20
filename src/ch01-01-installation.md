# Installation and Toolchains

To build and run C++23 programs, you need two tools:

1. A **C++23 compiler** (and its matching standard library)
2. **xmake**, a fast, cross-platform C++ build tool and package manager

If you have ever used Rust's `cargo`, xmake fills that same role for C++: it generates projects, invokes your compiler and linker in parallel, manages debug and release modes, handles sanitizers, and installs third-party packages.

## Choosing a C++23 Compiler

| Compiler | Recommended Version | Standard Library |
| :--- | :--- | :--- |
| GCC (`g++`) | GCC 14+ (GCC 15/16 ideal) | `libstdc++` |
| Clang (`clang++`) | Clang 18+ | `libc++` or `libstdc++` |
| MSVC (`cl.exe`) | Visual Studio 2022 (recent 17.x) | Microsoft STL |

Because compiler support and standard-library support evolve at slightly different speeds, check the [C++23 compiler support table on cppreference](https://en.cppreference.com/w/cpp/compiler_support/23) if a specific header such as `<print>`, `<flat_map>`, `<mdspan>`, or `<generator>` is missing on your machine.

### Checking Your Compiler

Open a terminal and check what is installed:

```sh
g++ --version
clang++ --version
```

On Windows, you can install Visual Studio 2022 (with the "Desktop development with C++" workload) or MSYS2/MinGW-w64. You only need *one* of these compilers—xmake detects it automatically.

## Installing xmake

Follow the instructions for your operating system (from [xmake.io](https://xmake.io/guide/quick-start.html)):

- **Fedora**: `sudo dnf install xmake`
- **Ubuntu / Debian**: `sudo apt install xmake` (or use the `ppa:xmake-io/xmake` PPA for a newer version)
- **Arch Linux**: `sudo pacman -S xmake`
- **macOS (Homebrew)**: `brew install xmake`
- **Windows (Scoop or Winget)**: `scoop install xmake` or `winget install xmake`
- **Shell installer (Linux / macOS)**: `curl -fsSL https://xmake.io/shget.text | bash`

> **Tip:** Avoid running xmake as `root` unless you really have to. Installing and building as your regular user keeps file permissions safe and avoids warnings.

### Verifying xmake

Check that xmake is available in your terminal:

```sh
xmake --version
```

You should see a version line such as `xmake v2.9.8` or `xmake v3.x.x`. Once both your compiler and xmake respond with version numbers, you are ready to write your first C++23 program!
