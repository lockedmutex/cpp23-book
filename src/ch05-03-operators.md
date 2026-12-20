# Operators: Multidimensional `[]`, `<=>`, and `static ()`

C++23 adds two clean operator upgrades alongside C++20's `<=>` spaceship operator.

## Three-Way Comparison (`<=>`)

Instead of writing six boilerplate operators (`==`, `!=`, `<`, `<=`, `>`, `>=`), default `<=>` once:

```cpp
#include <compare>
#include <print>

struct Version {
	int major;
	int minor;
	int patch;

	auto operator<=>(const Version&) const = default;
};

int main() {
	Version v1{2, 3, 0};
	Version v2{2, 4, 1};
	std::println("v1 < v2: {}, v1 == v2: {}", v1 < v2, v1 == v2);
}
```

Defaulting `operator<=>` automatically synthesizes `operator==` as well, giving you all six relational and equality comparisons (`==`, `!=`, `<`, `<=`, `>`, `>=`) using lexicographical member-by-member comparison. (If you write a *custom* `operator<=>` body instead of `= default`, you must also define `operator==` explicitly.)

## Multidimensional Subscript `operator[]` (C++23)

Before C++23, `operator[]` could only take a single argument, forcing matrix libraries to use `m(row, col)`. C++23 lifts that restriction:

```cpp
#include <array>
#include <cstddef>
#include <print>

struct Matrix2x2 {
	std::array<double, 4> data{};

	double& operator[](std::size_t row, std::size_t col) {
		return data[row * 2 + col];
	}

	double operator[](std::size_t row, std::size_t col) const {
		return data[row * 2 + col];
	}
};

int main() {
	Matrix2x2 m{};
	m[0, 1] = 4.5;
	std::println("m[0, 1] = {}", m[0, 1]);
}
```

## `static operator()` and `static operator[]` (C++23)

Stateless function objects (like custom comparators or hashers) no longer need to pass a hidden `this` pointer on every call:

```cpp
#include <print>

struct Doubler {
	static constexpr int operator()(int x) {
		return x * 2;
	}
};

int main() {
	Doubler d;
	std::println("{} {}", d(21), Doubler::operator()(21));
}
```

Marking `operator()` as `static` lets the compiler avoid passing an unused object pointer, improving codegen and allowing direct static invocation.
