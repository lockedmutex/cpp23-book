# Foreword

C++ has existed for over four decades, and many tutorials still teach it as "C with classes" before bolting modern features on as an afterthought. That approach forces beginners to unlearn dangerous habits—manual memory management, unchecked raw arrays, and cryptic template errors—before they can write clean code.

C++23 is a milestone release that rounds out the major shifts introduced in C++11, C++17, and C++20:

1. **Printing is finally ergonomic**: `<print>` provides `std::print` and `std::println` with compile-time checked format strings.
2. **Errors as values are standardized**: `<expected>` gives you `std::expected<T, E>` alongside monadic `.and_then()`, `.transform()`, and `.or_else()` on both `std::expected` and `std::optional`.
3. **Ranges are complete**: `std::views::zip`, `enumerate`, `chunk`, `slide`, `stride`, `cartesian_product`, `join_with`, `std::ranges::fold_left`, and `std::ranges::to` turn lazy pipelines into everyday tools.
4. **Deducing `this`** eliminates repetitive `const`/non-`const` and lvalue/rvalue member overloads and enables recursive lambdas and simpler CRTP.
5. **Standard library modules** (`import std;`) let compilers skip reparsing tens of thousands of lines of headers.

## How to Use This Book

This book assumes you have written code in at least one programming language before, though not necessarily C or C++. Read the chapters in order: concept chapters (such as Chapters 3, 4, 5, 6, 9, 10, 13, and 16) alternate with hands-on project chapters (Chapters 2, 12, and 20) where you apply what you just learned to build real programs.

When you want exhaustive reference signatures, edge-case rules, or compiler support tables, consult [cppreference.com](https://en.cppreference.com/w/cpp/23) alongside this book.
