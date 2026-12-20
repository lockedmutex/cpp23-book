# Exceptions, `noexcept`, and Exception Safety

Exceptions remain a core part of C++—used by `std::vector::at()`, `std::stoi()`, and memory allocation (`std::bad_alloc`).

```cpp
#include <print>
#include <stdexcept>
#include <vector>

int main() {
	std::vector<int> v{1, 2, 3};
	try {
		std::println("{}", v.at(10));
	} catch (const std::out_of_range& ex) {
		std::println("Caught out_of_range: {}", ex.what());
	}
}
```

Always **throw by value** and **catch by `const` reference** (`const std::exception&`) to avoid object slicing and unnecessary copies.

## `noexcept`

Mark functions that cannot throw as `noexcept`—especially move constructors and move assignment operators. Containers like `std::vector` will only use your type's fast move constructor during reallocation if it is marked `noexcept`; otherwise they fall back to copying to preserve the strong exception guarantee.

## When to Choose `std::expected` vs. Exceptions

- Use **`std::expected<T, E>`** when failure is a normal, anticipated outcome (parsing user input, opening a file, network timeouts, API boundaries).
- Use **exceptions** when failure is truly exceptional (out of memory, invariant violations deep inside an operator or constructor that cannot return `std::expected`).
