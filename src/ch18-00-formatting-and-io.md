# Formatting, I/O, and Text Processing

## `std::format`, `std::print`, and Custom Formatters

C++20's `<format>` and C++23's `<print>` bring Python/Rust-style formatting to C++ with compile-time format-string validation. C++23 also adds built-in formatting for **ranges, tuples, and pairs**, so you can print a `std::vector<int>` or `std::map<std::string, int>` directly:

```cpp
#include <format>
#include <map>
#include <print>
#include <string>
#include <vector>

struct Point {
	int x;
	int y;
};

template <>
struct std::formatter<Point> {
	constexpr auto parse(std::format_parse_context& ctx) {
		auto it = ctx.begin();
		if (it != ctx.end() && *it != '}') {
			throw std::format_error("invalid format specifier for Point");
		}
		return it;
	}

	auto format(const Point& p, std::format_context& ctx) const {
		return std::format_to(ctx.out(), "({}, {})", p.x, p.y);
	}
};

int main() {
	std::vector<int> nums{1, 2, 3};
	std::map<std::string, int> counts{{"a", 1}, {"b", 2}};
	Point pt{10, 20};

	std::println("nums = {}", nums);
	std::println("counts = {}", counts);
	std::println("point = {}", pt);
}
```

## `<spanstream>` (C++23) and `<filesystem>`

- **`<spanstream>`** (`std::ispanstream`, `std::ospanstream`) lets streams read or write characters in a buffer you provide through `std::span<char>`. The underlying character buffer is not dynamically grown by the stream, though other stream operations may still allocate memory.
- **`<filesystem>`** (`std::filesystem::path`, `directory_iterator`, `exists`, `file_size`) provides portable path manipulation and directory traversal.
- **Exclusive file creation (C++23)**: Open a file for output with `std::ios::noreplace` to fail if the target already exists. This is useful when you must create a new file without replacing an existing one. Check whether opening succeeded, and consult your platform's documentation when building cross-process locking.

## Bit Manipulation (`<bit>` and `std::byteswap`)

C++23 adds **`std::byteswap`** to `<bit>`. It reverses the order of bytes in an integer. When converting to or from network byte order (big-endian), first consider your machine's byte order using `std::endian::native`. This is simplest on ordinary little-endian and big-endian machines. Some unusual machines have mixed byte order.

```cpp
#include <bit>
#include <cstdint>
#include <print>

int main() {
	constexpr std::uint32_t value = 0x12345678u;
	constexpr std::uint32_t swapped = std::byteswap(value);
	std::println("0x{:08X} -> 0x{:08X}", value, swapped);
}
```
