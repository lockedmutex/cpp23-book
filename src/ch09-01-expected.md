# Recoverable Errors with `std::expected`

`std::expected<T, E>` (`<expected>`) holds either an expected value of type `T` or an unexpected error of type `E`. Like `std::optional`, it supports monadic chaining with `.and_then()`, `.transform()`, `.or_else()`, and `.transform_error()`:

```cpp
#include <expected>
#include <print>
#include <utility>

enum class MathError {
	DivisionByZero,
	NegativeInput,
};

std::expected<double, MathError> safe_div(double a, double b) {
	if (b == 0.0) {
		return std::unexpected(MathError::DivisionByZero);
	}
	return a / b;
}

std::expected<double, MathError> require_non_negative(double x) {
	if (x < 0.0) {
		return std::unexpected(MathError::NegativeInput);
	}
	return x;
}

int main() {
	auto result = safe_div(10.0, 2.0)
		.and_then(require_non_negative)
		.transform([](double x) { return x * 100.0; });

	if (result) {
		std::println("Result: {}", *result);
	} else {
		std::println("Error code: {}", std::to_underlying(result.error()));
	}
}
```

Why `std::expected` is a game changer for C++23:

- The error type `E` is part of the function's return type, so callers cannot accidentally overlook that the function can fail.
- There is no stack unwinding cost on the error path, making it ideal for parsers, networking, game engines, and embedded systems.
- If a function has no success value (similar to `Result<(), E>`), use `std::expected<void, E>`.
