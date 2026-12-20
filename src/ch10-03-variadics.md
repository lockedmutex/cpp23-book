# Variadic Templates and Fold Expressions

Variadic templates accept any number of arguments of any types. Combined with **fold expressions**, they let you process parameter packs cleanly without recursive template boilerplate:

```cpp
#include <print>

template <typename... Args>
auto sum_all(Args... args) {
	return (args + ... + 0);
}

template <typename... Args>
void print_lines(const Args&... args) {
	(std::println("- {}", args), ...);
}

int main() {
	std::println("sum = {}", sum_all(1, 2, 3, 4, 5));
	print_lines("C++23", 42, 3.14);
}
```

- `(args + ... + 0)` is a binary right fold that expands to `(1 + (2 + (3 + (4 + (5 + 0)))))`, safely returning `0` even if `sum_all()` is called with zero arguments.
- `(std::println("- {}", args), ...)` folds over the comma operator to invoke `std::println` once per argument in left-to-right order.
