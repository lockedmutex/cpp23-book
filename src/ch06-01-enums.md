# Scoped Enums and `std::to_underlying`

Always prefer `enum class` (scoped enums) over legacy unscoped `enum`. Scoped enums do not pollute the enclosing namespace and do not silently convert to `int`:

```cpp
#include <cstdint>
#include <print>
#include <string_view>
#include <utility>

enum class HttpStatus : std::uint16_t {
	Ok = 200,
	NotFound = 404,
	InternalError = 500,
};

std::string_view describe(HttpStatus status) {
	using enum HttpStatus;
	switch (status) {
	case Ok:
		return "OK";
	case NotFound:
		return "Not Found";
	case InternalError:
		return "Internal Server Error";
	}
	return "Unknown";
}

int main() {
	HttpStatus s = HttpStatus::NotFound;
	std::println("{} -> {}", std::to_underlying(s), describe(s));
}
```

Two modern features shine here:

- `using enum HttpStatus;` brings the enumerator names into local scope inside the `switch`, avoiding repetitive `HttpStatus::` prefixes while keeping the enum scoped everywhere else.
- `std::to_underlying(s)` (C++23, in `<utility>`) converts a scoped enum cleanly to its exact underlying integer type (`std::uint16_t`), replacing verbose `static_cast<std::underlying_type_t<HttpStatus>>(s)`.
