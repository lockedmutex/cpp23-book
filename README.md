# The C++23 Programming Language (mdBook)

A progressive, practical guide to modern ISO C++23 structured and written in the style of *The Rust Programming Language*.

## Building and Reading Locally

Install [mdBook](https://rust-lang.github.io/mdBook/) and serve the book locally:

```zsh
mdbook serve --open
```

To generate static HTML in `book/`:

```zsh
mdbook build
```

## Compiling the Examples

All examples target ISO C++23 (`-std=c++23`). Recent GCC (14+ or 16) or Clang (18+) with libc++ or libstdc++ is recommended:

```zsh
g++ -std=c++23 -Wall -Wextra -Wpedantic main.cpp -o main
./main
```

For examples using `<stacktrace>` on GCC/libstdc++:

```zsh
g++ -std=c++23 -Wall -Wextra main.cpp -lstdc++exp -o main
```
