# Foreword

C++ has existed for over four decades, and many tutorials still teach it as "C with classes" before bolting modern features on at the end. That approach forces you to unlearn dangerous habits—manual memory management, unchecked raw arrays, and cryptic template errors—before you can write clean, readable code.

C++23 is a milestone release that rounds out the major shifts introduced in C++11, C++17, and C++20:

1. **Printing is finally ergonomic**: `<print>` provides `std::print` and `std::println` with compile-time checked format strings.
2. **Errors as values are standardized**: `<expected>` gives you `std::expected<T, E>` alongside monadic `.and_then()`, `.transform()`, and `.or_else()` on both `std::expected` and `std::optional`.
3. **Ranges feel complete**: `std::views::zip`, `enumerate`, `chunk`, `slide`, `stride`, `cartesian_product`, `join_with`, `std::ranges::fold_left`, and `std::ranges::to` turn lazy data pipelines into everyday tools.
4. **Deducing `this`** removes repetitive `const`/non-`const` and lvalue/rvalue member overloads and enables recursive lambdas and simpler CRTP.
5. **Standard library modules** (`import std;`) let compilers stop reparsing tens of thousands of lines of headers over and over.

## How to Use This Book

This book assumes you have written code in at least one programming language before, though not necessarily C or C++. Read the chapters in order: concept chapters alternate with hands-on project chapters—the guessing game (Chapter 2), `minigrep` (Chapter 12), and the multithreaded thread pool (Chapter 21)—where you combine what you learned to build working programs.

Early in Chapter 1, you will get comfortable with **xmake** and learn what actually happens when C++ turns your source files into a runnable program. Later, in Chapter 16, you will explore **simple data structures and algorithms**—Big-O intuition, stacks, queues, linked lists, searching, sorting, binary search trees, hash maps, and simple graph traversal—using safe, modern C++23.

When you want exact signatures, edge-case rules, or compiler support tables, keep [cppreference.com](https://en.cppreference.com/cpp/23) and the [xmake documentation](https://xmake.io/) handy alongside this book.
