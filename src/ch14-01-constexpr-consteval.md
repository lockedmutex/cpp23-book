# `constexpr` and `consteval` in C++23

C++23 relaxes several remaining limits on `constexpr` functions and adds `constexpr` support to more of the standard library:

- **`constexpr std::unique_ptr`**: Dynamic allocations inside `constexpr` functions can now use `std::make_unique` (as long as all allocated memory is freed before constant evaluation ends).
- **`constexpr std::bitset`** and **`constexpr std::to_chars` / `std::from_chars`** (for integers).
- **`constexpr` `<cmath>` functions** (such as `std::abs`, `std::fmod`, `std::floor`, `std::ceil`, `std::trunc`, `std::round`).
- **Non-literal variables and `static constexpr` variables** are now permitted inside `constexpr` functions (as long as non-literal paths aren't executed during constant evaluation).

```cpp
#include <array>
#include <memory>
#include <print>

consteval int sum_dynamic_at_compile_time(int n) {
	auto ptr = std::make_unique<int>(0);
	for (int i = 1; i <= n; ++i) {
		*ptr += i;
	}
	return *ptr;
}

int main() {
	constexpr int total = sum_dynamic_at_compile_time(100);
	static_assert(total == 5050);
	std::println("Compile-time sum(1..100) = {}", total);
}
```

Use **`consteval`** when a function *must* run at compile time (for example, validating a format string or building a compile-time lookup table). Use **`constexpr`** when a function should work at both compile time and runtime.
