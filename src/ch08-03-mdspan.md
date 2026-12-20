# Multidimensional Views with `std::mdspan`

Before C++23, working with a 2D image or matrix stored in a flat `std::vector` often required index math such as `buf[row * cols + col]`. C++23 introduces **`std::mdspan`** (`<mdspan>`), a lightweight view that lets you access existing data using multiple indices. Different layout mappings can describe contiguous or strided storage.

```cpp
#include <cstddef>
#include <mdspan>
#include <print>
#include <vector>

int main() {
	std::vector<int> storage{1, 2, 3, 4, 5, 6};

	auto grid = std::mdspan(storage.data(), 2, 3);

	for (std::size_t r = 0; r < grid.extent(0); ++r) {
		for (std::size_t c = 0; c < grid.extent(1); ++c) {
			std::print("{} ", grid[r, c]);
		}
		std::println("");
	}
}
```

Let's unpack what makes `std::mdspan` special:

- It combines with C++23's multidimensional `operator[]`, letting you index naturally as `grid[r, c]`.
- It owns no memory—it merely interprets `storage.data()` as a `2 x 3` grid.
- You can choose how indices map to memory (`std::layout_right` for row-major order, `std::layout_left` for column-major order, or `std::layout_stride` for custom strides). `mdspan` itself does not allocate the elements, and simple mappings can be optimized efficiently. Performance depends on the chosen mapping and how you use it.
