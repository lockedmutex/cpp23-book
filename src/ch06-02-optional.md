# `std::optional` and Monadic Operations

When a function might not have a value to return—such as searching a list or parsing an optional config key—return `std::optional<T>` instead of a raw pointer or a sentinel value.

C++23 adds **monadic operations** to `std::optional`: `.and_then()`, `.transform()`, and `.or_else()`, eliminating nested `if (opt.has_value())` pyramids.

```cpp
#include <optional>
#include <print>
#include <string>
#include <string_view>

std::optional<std::string> find_env(std::string_view key) {
	if (key == "PORT") {
		return "8080";
	}
	return std::nullopt;
}

std::optional<int> parse_port(const std::string& raw) {
	if (raw == "8080") {
		return 8080;
	}
	return std::nullopt;
}

int main() {
	int port = find_env("PORT")
		.and_then(parse_port)
		.transform([](int p) { return p + 1; })
		.value_or(3000);

	std::println("Resolved port: {}", port);

	auto fallback = find_env("MISSING")
		.or_else([]() -> std::optional<std::string> { return "default"; });

	std::println("Fallback: {}", *fallback);
}
```

How the three monadic methods differ:

- **`.and_then(f)`**: Calls `f(value)` when engaged; `f` must itself return a `std::optional<U>`. Used for chaining fallible steps.
- **`.transform(f)`**: Calls `f(value)` when engaged and wraps the plain result `U` into `std::optional<U>`.
- **`.or_else(f)`**: Calls `f()` only when empty, returning a recovery `std::optional<T>`.
- **`.value_or(default)`**: Unwraps the value or returns `default` if empty.
