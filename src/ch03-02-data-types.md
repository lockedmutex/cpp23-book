# Data Types and C++23 Literals

C++ is statically typed: every expression has a known type at compile time.

## Integer Types

Built-in types like `int` and `long` only guarantee *minimum* bit widths, so their exact size varies by platform (for example, `long` is 32 bits on 64-bit Windows but 64 bits on 64-bit Linux and macOS). When exact bit width matters, use `<cstdint>`:

| Signed | Unsigned | Bit Width |
| :--- | :--- | :--- |
| `std::int8_t` | `std::uint8_t` | 8-bit |
| `std::int16_t` | `std::uint16_t` | 16-bit |
| `std::int32_t` | `std::uint32_t` | 32-bit |
| `std::int64_t` | `std::uint64_t` | 64-bit |
| `std::ptrdiff_t` | `std::size_t` | Pointer / size width |

### C++23 `uz` and `z` Literal Suffixes

A classic C++ annoyance was writing `for (auto i = 0; i < vec.size(); ++i)`, which compared a signed `int` against an unsigned `std::size_t`. C++23 adds `uz` (or `UZ`) for `std::size_t` and `z` (or `Z`) for the signed integer type corresponding to `std::size_t` (`std::make_signed_t<std::size_t>`):

```cpp
#include <print>
#include <vector>

int main() {
	std::vector<int> nums{10, 20, 30};
	for (auto i = 0uz; i < nums.size(); ++i) {
		std::println("nums[{}] = {}", i, nums[i]);
	}
}
```

Here `0uz` deduces `i` directly as `std::size_t`, matching `nums.size()` with zero signed/unsigned mismatch warnings.

## Floating-Point Types and `<stdfloat>` (C++23)

Standard floating-point types are `float`, `double`, and `long double`. C++23 introduces optional fixed-width IEEE floating-point types in `<stdfloat>`:

- `std::float16_t` (suffix `f16`)
- `std::float32_t` (suffix `f32`)
- `std::float64_t` (suffix `f64`)
- `std::float128_t` (suffix `f128`)
- `std::bfloat16_t` (suffix `bf16`, widely used in machine learning)

Check availability with feature-test macros such as `#ifdef __STDCPP_FLOAT32_T__`.

## Booleans, Characters, Tuples, and Arrays

```cpp
#include <array>
#include <print>
#include <tuple>

int main() {
	bool active = true;
	char letter = 'Z';

	std::tuple<int, double, char> tup{500, 6.4, 'x'};
	auto [a, b, c] = tup;

	std::array<int, 4> fixed{1, 2, 3, 4};

	std::println("active={} letter={} tuple=({}, {}, {}) fixed[0]={}",
		active, letter, a, b, c, fixed[0]);
}
```

- `std::tuple` groups heterogeneous values of fixed size, unpacked cleanly with structured bindings `auto [a, b, c] = tup;`.
- `std::array<T, N>` is a fixed-size stack array that knows its own `.size()`, does not decay to a raw pointer, and has zero overhead compared to a C array `int fixed[4]`.
