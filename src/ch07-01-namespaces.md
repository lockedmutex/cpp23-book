# Namespaces and Header Hygiene

Namespaces group related types and functions under a shared prefix. C++17+ allows concise nested namespace syntax:

```cpp
#include <print>

namespace myapp::net {
	inline constexpr int default_port = 8080;

	void connect(int port) {
		std::println("Connecting on port {}", port);
	}
}

int main() {
	myapp::net::connect(myapp::net::default_port);
}
```

## Header Best Practices

When working with headers (`.hpp`):

1. Always start every header with `#pragma once` (or traditional include guards) to prevent double inclusion.
2. Never put `using namespace std;` in a header file—it forces the entire `std` namespace into every file that includes your header.
3. Put internal implementation helpers inside an **anonymous namespace** (`namespace { ... }`) in `.cpp` files so they have internal linkage and cannot collide across translation units.

## C++23 Preprocessor Improvements

C++23 adds three small, practical preprocessor directives aligned with C23:

- `#elifdef MACRO` and `#elifndef MACRO` as cleaner shorthands for `#elif defined(MACRO)` and `#elif !defined(MACRO)`.
- `#warning "message"` as a standard way to emit a compiler warning without halting compilation (complementing `#error`).
