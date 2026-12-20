# Functions

Functions in C++ specify their return type, name, and typed parameters. Unlike Rust, C++ does not have implicit return from the last expression—you must use the `return` keyword for non-`void` functions (except `main`).

```cpp
#include <print>

int add_one(int x) {
	return x + 1;
}

auto multiply(int a, int b) -> int {
	return a * b;
}

int main() {
	std::println("add_one(5) = {}", add_one(5));
	std::println("multiply(3, 4) = {}", multiply(3, 4));
}
```

The second function uses a **trailing return type** (`auto multiply(int a, int b) -> int`). Trailing return types are especially useful in templates where the return type depends on the parameters.

## How Parameters Are Passed

Choosing how to pass parameters is central to writing fast, safe C++:

1. **By value (`T`)**: Best for small, cheap-to-copy types (`int`, `double`, `std::string_view`, `std::span`, small structs) or when the function needs its own owned copy.
2. **By `const` reference (`const T&`)**: Best for larger read-only objects (`std::vector`, `std::map`, large structs) to avoid copying.
3. **By mutable reference (`T&`)**: When the function intentionally modifies the caller's object in place.

```cpp
#include <print>
#include <string>
#include <string_view>

void greet(std::string_view name) {
	std::println("Hello, {}!", name);
}

void shout(std::string& text) {
	text += "!";
}

int main() {
	std::string msg = "C++23";
	shout(msg);
	greet(msg);
}
```

## `[[nodiscard]]` and Default Arguments

Marking a function `[[nodiscard]]` instructs the compiler to warn if a caller ignores its return value—essential for functions returning error codes or `std::expected`:

```cpp
[[nodiscard]] int compute_checksum(int seed, int salt = 17) {
	return (seed * 31) ^ salt;
}
```

Default arguments (`int salt = 17`) let callers omit trailing parameters when the common default applies.
