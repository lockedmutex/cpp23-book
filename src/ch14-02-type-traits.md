# Type Traits and Metaprogramming

`<type_traits>` lets you inspect and transform types at compile time. Pair type traits with `if constexpr` to write clean generic code that adapts to each type's capabilities.

C++23 adds several useful traits:

- `std::is_scoped_enum_v<T>`: Distinguishes `enum class` from unscoped `enum`.
- `std::is_implicit_lifetime_v<T>`: Checks whether a type supports implicit object creation (important for raw memory / `std::start_lifetime_as`).
- `std::reference_constructs_from_temporary_v<T, U>` and `std::reference_converts_from_temporary_v<T, U>`: Helps library authors prevent dangling references bound to temporaries.

```cpp
#include <print>
#include <type_traits>
#include <utility>

enum class Mode { Fast, Safe };

template <typename T>
void print_info(T value) {
	if constexpr (std::is_scoped_enum_v<T>) {
		std::println("Scoped enum underlying value: {}", std::to_underlying(value));
	} else {
		std::println("Regular value: {}", value);
	}
}

int main() {
	print_info(Mode::Safe);
	print_info(42);
}
```
