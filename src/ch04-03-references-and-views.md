# References, `std::span`, and `std::string_view`

When a function only needs to *borrow* data without taking ownership, C++ gives you references (`T&`, `const T&`) and non-owning views (`std::string_view`, `std::span`).

## References

A reference is an alias to an existing object. Unlike a raw pointer, a reference cannot be null and cannot be rebound to a different object after initialization:

```cpp
#include <cstddef>
#include <print>
#include <string>

std::size_t calculate_length(const std::string& s) {
	return s.size();
}

int main() {
	std::string s1 = "hello";
	std::size_t len = calculate_length(s1);
	std::println("The length of '{}' is {}.", s1, len);
}
```

## Non-Owning Views: `std::string_view` and `std::span`

`const std::string&` only accepts `std::string`—passing a string literal `"hello"` silently allocates a temporary `std::string`! Instead, use:

- `std::string_view` (`<string_view>`) for read-only views over any contiguous character sequence (`std::string`, string literals, substrings).
- `std::span<T>` (`<span>`) for views over any contiguous sequence of elements (`std::vector`, `std::array`, C arrays).

```cpp
#include <array>
#include <print>
#include <span>
#include <string_view>
#include <vector>

int sum(std::span<const int> values) {
	int total = 0;
	for (int v : values) {
		total += v;
	}
	return total;
}

std::string_view first_word(std::string_view text) {
	auto pos = text.find(' ');
	return pos == std::string_view::npos ? text : text.substr(0, pos);
}

int main() {
	std::vector<int> v{1, 2, 3, 4};
	std::array<int, 3> a{10, 20, 30};

	std::println("sum(v) = {}, sum(a) = {}", sum(v), sum(a));
	std::println("first word = '{}'", first_word("modern cpp23 book"));
}
```

## Avoiding Dangling References and Views

Because `std::string_view`, `std::span`, and `const T&` do not own their data, the underlying owner **must outlive the view**. Never return a reference or `std::string_view` pointing to a local variable created inside the function:

- Return `std::string` or `std::vector<T>` by value when creating new data.
- Take `std::string_view` or `std::span<const T>` by value as function parameters.
