# The C++23 Programming Language

*A progressive, practical guide to ISO/IEC 14882:2023 (C++23).*

Welcome to **The C++23 Programming Language**. This book teaches modern C++23 from the ground up using the friendly, example-first approach popularized by *The Rust Programming Language*.

Instead of starting with C-era pointer arithmetic, raw `new`/`delete`, and `printf`, you will learn C++23 as a clean, expressive systems language built around:

- **Value semantics and RAII** for predictable resource cleanup without a garbage collector
- **Zero-overhead abstractions** such as `std::span`, `std::string_view`, `std::ranges`, and `std::mdspan`
- **Explicit error handling** with `std::expected` and monadic `std::optional`
- **Compile-time verification** via concepts, `constexpr`, `consteval`, and `static_assert`
- **Clear output and modularity** with `std::println` and C++23 standard library modules (`import std;`)
- **Practical fundamentals**, including how C++ compilation works with **xmake** and a gentle introduction to **data structures and algorithms**

Every project in this book uses **[xmake](https://xmake.io/)** as its single build system, so you can create, build, run, debug, and sanitize your programs with short, consistent commands. Code listings are kept free of inline comments so you can read them as they appear in real projects; the explanation right below each listing walks through the important lines and explains *why* they work.
