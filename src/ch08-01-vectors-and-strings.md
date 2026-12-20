# Vectors, Arrays, and Strings

## `std::vector<T>`: Your Default Sequence

`std::vector<T>` stores elements contiguously in memory, giving \\(O(1)\\) random access, amortized \\(O(1)\\) `push_back`/`emplace_back`, and unmatched CPU cache performance:

```cpp
#include <print>
#include <vector>

int main() {
	std::vector<int> v{10, 20, 30};
	v.push_back(40);

	std::println("third = {}, checked = {}", v[2], v.at(2));

	for (int& n : v) {
		n += 1;
	}
	std::println("updated = {}", v);
}
```

Notice two details:

- `v[2]` does no bounds check (fast, undefined behavior if out of bounds); `v.at(2)` checks bounds and throws `std::out_of_range` if invalid.
- In C++23, `std::println("{}", v)` can print standard ranges and containers directly!

## `std::string` C++23 Additions

C++23 adds two quality-of-life methods to `std::string` and `std::string_view`:

1. **`.contains(sub)`**: Finally replaces `s.find(sub) != std::string::npos`.
2. **`.resize_and_overwrite(max_size, op)`**: Lets you write directly into a string's uninitialized buffer (e.g., from a C API or decompression routine) without zero-initializing it first.

```cpp
#include <print>
#include <string>

int main() {
	std::string text = "modern C++23 systems programming";
	if (text.contains("C++23")) {
		std::println("Found C++23 in '{}'", text);
	}
}
```
