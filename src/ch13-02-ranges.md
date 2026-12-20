# Ranges and C++23 Views

C++20 introduced `<ranges>` with pipe syntax (`|`) and lazy views (`filter`, `transform`, `take`). C++23 turns Ranges into a complete daily toolkit by adding:

- **`std::views::zip`** and **`zip_transform`**: Iterate multiple ranges in lockstep.
- **`std::views::enumerate`**: Pair each element with its 0-based index.
- **`std::views::chunk(n)`** and **`chunk_by(pred)`**: Split a range into non-overlapping chunks.
- **`std::views::slide(n)`** and **`adjacent<N>`** (`pairwise`): Sliding windows over elements.
- **`std::views::stride(n)`**: Step through every \\(n\\)-th element.
- **`std::views::cartesian_product`**: All combinations across multiple ranges.
- **`std::views::join_with(delim)`**: Flatten nested ranges with a delimiter.
- **`std::views::repeat(val)`**: Infinite (or bounded) repetition of a value.
- **`std::ranges::to<Container>()`**: Materialize any lazy view directly into a `std::vector`, `std::set`, `std::string`, etc.
- **`std::ranges::fold_left` / `fold_right`**: Constrained range reductions.

```cpp
#include <algorithm>
#include <functional>
#include <print>
#include <ranges>
#include <string>
#include <vector>

int main() {
	std::vector<int> nums{1, 2, 3, 4, 5, 6};

	auto evens_squared = nums
		| std::views::filter([](int x) { return x % 2 == 0; })
		| std::views::transform([](int x) { return x * x; })
		| std::ranges::to<std::vector>();

	std::println("evens_squared = {}", evens_squared);

	std::vector<std::string> names{"Alice", "Bob", "Carol"};
	for (auto [idx, name] : std::views::enumerate(names)) {
		std::println("{}: {}", idx, name);
	}

	int total = std::ranges::fold_left(evens_squared, 0, std::plus<>{});
	std::println("sum = {}", total);
}
```

Views are **lazy**: `filter` and `transform` allocate no intermediate vectors. Only when `std::ranges::to<std::vector>()` runs—or when a `for` loop iterates the view—are the elements computed on demand.
