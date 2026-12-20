# The C++23 Programming Language (mdBook)

A progressive, beginner-friendly guide to modern ISO C++23, written in the approachable style of *The Rust Programming Language*.

This book uses **[xmake](https://xmake.io/)** as its single build system throughout every chapter.

> [!NOTE]
> This book was written with the assistance of an LLM/AI. Please verify critical details against authoritative references such as [cppreference.com](https://en.cppreference.com/cpp/23) and the [xmake documentation](https://xmake.io/).

## Building and Reading the Book Locally

Install [mdBook](https://rust-lang.github.io/mdBook/) and serve the book locally:

```sh
mdbook serve --open
```

To generate the static HTML site in `book/`:

```sh
mdbook build
```

## Running the Book's Examples with xmake

Every project example targets ISO C++23 (`set_languages("cxx23")`). Install [xmake](https://xmake.io/) and a recent C++23 compiler (GCC 14+, Clang 18+, or recent MSVC), then inside any example directory run:

```sh
xmake
xmake run
```

To switch between debug, release, and sanitizer builds:

```sh
xmake f -m debug
xmake f -m release
xmake f -m asan
xmake
```

## License

The code in this repository is licensed under the BSD-2-Clause License.
