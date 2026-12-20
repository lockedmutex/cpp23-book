# Lazy Sequences with `std::generator`

C++20 added low-level coroutine machinery (`co_yield`, `co_await`, `co_return`), but left out standard coroutine types. C++23 ships the first standard coroutine type: **`std::generator<T>`** in `<generator>`.

```cpp
#include <generator>
#include <limits>
#include <print>
#include <ranges>

std::generator<int> fibonacci() {
	int a = 0;
	int b = 1;
	while (true) {
		co_yield a;
		// Stop before adding two values would overflow int.
		if (a > std::numeric_limits<int>::max() - b) {
			co_return;
		}
		int next = a + b;
		a = b;
		b = next;
	}
}

int main() {
	for (int n : fibonacci() | std::views::take(10)) {
		std::print("{} ", n);
	}
	std::println("");
}
```

Each time the loop asks for another number, `fibonacci()` continues from `co_yield a`, calculates the next value, and pauses again. The generator works with range tools such as `std::views::take`, `filter`, and `transform`. This example stops before an `int` addition could overflow. Some standard library versions still do not provide `<generator>`.
