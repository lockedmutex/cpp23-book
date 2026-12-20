# Lambdas and `std::move_only_function`

A lambda is an anonymous function object created inline. C++23 enhances lambdas in three practical ways:

1. **Optional `()`**: If a lambda takes no parameters, you can omit `()` even with specifiers like `mutable` or `static`: `[x] mutable { return ++x; }`.
2. **`static` lambdas**: Captureless lambdas can be marked `static` so `operator()` takes no `this` pointer.
3. **Recursive lambdas with deducing `this`**: A lambda can name itself via `this auto self` without `std::function` overhead!

```cpp
#include <functional>
#include <memory>
#include <print>

int main() {
	auto fib = [](this auto self, int n) -> int {
		if (n <= 1) {
			return n;
		}
		return self(n - 1) + self(n - 2);
	};

	std::println("fib(10) = {}", fib(10));

	auto ptr = std::make_unique<int>(42);
	std::move_only_function<int()> task = [p = std::move(ptr)]() {
		return *p;
	};

	std::println("task() = {}", task());
}
```

## Why `std::move_only_function` (C++23, `<functional>`) Matters

Traditional `std::function` requires every stored callable to be **copyable**, which prevented storing lambdas that capture a `std::unique_ptr` or `std::packaged_task`. C++23's `std::move_only_function` lifts that restriction—it also supports `const`, `noexcept`, and ref-qualified signatures (such as `std::move_only_function<void() const noexcept>`).
