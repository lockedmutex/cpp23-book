# Compile-Time Checks and Unit Tests

## `static_assert` and C++23 Deferred Failure

Whenever a function is `constexpr`, you can test it directly at **compile time** with `static_assert`:

```cpp
constexpr int factorial(int n) {
	int res = 1;
	for (int i = 2; i <= n; ++i) {
		res *= i;
	}
	return res;
}

static_assert(factorial(0) == 1);
static_assert(factorial(5) == 120);
```

C++23 also fixes a classic template annoyance: `static_assert(false, "Unsupported type");` inside an uninstantiated template branch (such as an `if constexpr` `else` branch) now only triggers if that branch is actually instantiated! This change was also adopted as a Defect Report for earlier C++ standards.

## Structuring Runtime Unit Tests

C++ does not bundle a single test runner in the standard library; most teams use **Catch2**, **GoogleTest**, or **doctest**, or a tiny zero-dependency test driver for small projects:

```cpp
#include <cstdlib>
#include <print>
#include <source_location>

void expect(bool condition,
	std::source_location loc = std::source_location::current()) {
	if (!condition) {
		std::println("FAILED at {}:{}", loc.file_name(), loc.line());
		std::exit(1);
	}
}

int add(int a, int b) {
	return a + b;
}

int main() {
	expect(add(2, 2) == 4);
	expect(add(-1, 1) == 0);
	std::println("All tests passed.");
}
```

`std::source_location::current()` captures the caller's file name and line number automatically—replacing `__FILE__` and `__LINE__` macros with type-safe C++.
