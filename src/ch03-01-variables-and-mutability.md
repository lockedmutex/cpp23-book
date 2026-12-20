# Variables, Constants, and `constexpr`

Unlike Rust, C++ variables are **mutable by default**. To make a variable immutable, mark it `const`. Treating `const` as your default habit—and omitting it only when a value genuinely needs to change—prevents accidental mutations and makes code far easier to reason about.

```cpp
#include <print>

int main() {
	int x = 5;
	std::println("The value of x is: {}", x);
	x = 6;
	std::println("The value of x is: {}", x);

	const int max_points = 100'000;
	std::println("Max points: {}", max_points);
}
```

Notice the single quote `'` in `100'000`: C++ allows digit separators in numeric literals to improve readability. Attempting to assign `max_points = 200;` fails at compile time because `max_points` is `const`.

## `const` vs. `constexpr` vs. `constinit`

C++ distinguishes between "cannot be modified after initialization" (`const`) and "known at compile time" (`constexpr`):

```cpp
#include <print>

constexpr int square(int n) {
	return n * n;
}

constinit int global_counter = square(4);

int main() {
	constexpr int area = square(10);
	int runtime_input = 7;
	const int runtime_square = square(runtime_input);

	std::println("Compile-time area: {}", area);
	std::println("Runtime square: {}", runtime_square);
	std::println("Global counter: {}", global_counter);
}
```

- `constexpr` on a variable guarantees the value is computed at compile time (and implies `const`).
- `constexpr` on a function means it *can* run at compile time when given compile-time arguments, or at runtime otherwise.
- `constinit` (used on static or thread-local variables) requires static initialization. This helps avoid problems caused by the order in which global variables are initialized, but does not solve every initialization-order problem. Unlike `const`, it still allows the variable to change later.

## Type Deduction with `auto`

When the type is obvious from the initializer, `auto` lets the compiler deduce it:

```cpp
#include <print>
#include <string>

int main() {
	auto count = 42;
	auto ratio = 3.14;
	auto greeting = std::string{"hello"};
	const auto& ref = greeting;

	std::println("{} {} {}", count, ratio, ref);
}
```

`auto` strips top-level `const` and references, so write `const auto&` whenever you want a non-copying read-only reference to an existing object.

## Brace Initialization and Narrowing Protection

Use braces (`int x{5};`) when you want the compiler to reject **narrowing conversions**—conversions that could lose data or precision. The equals form (`int x = 5;`) is called *copy initialization* and allows silent truncation (though strict flags like `-Wconversion` warn about it):

```cpp
int ok = 3.9;
```

The line above silently truncates `3.9` to `3`, whereas `int bad{3.9};` is a **compile-time error** on every standard-conforming C++23 compiler.
