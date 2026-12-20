# Searching and Sorting

Two of the most common tasks in programming are **finding a value** and **putting values in order**. Let's write clean C++23 versions of the core algorithms so you can see how they work before reaching for `<algorithm>`.

## Linear Search vs. Binary Search

**Linear search** checks elements one by one from left to right. It works on *any* sequence—even an unsorted one—and takes \\(O(n)\\) time in the worst case.

If the data is already **sorted**, **binary search** does much better: it compares the target against the middle element and throws away half the remaining range every single step, finishing in \\(O(\log n)\\) time:

```cpp
#include <cstddef>
#include <numeric>
#include <optional>
#include <print>
#include <span>
#include <vector>

std::optional<std::size_t> linear_search(std::span<const int> items, int target) {
	for (std::size_t i = 0; i < items.size(); ++i) {
		if (items[i] == target) {
			return i;
		}
	}
	return std::nullopt;
}

std::optional<std::size_t> binary_search(std::span<const int> sorted, int target) {
	std::size_t low = 0;
	std::size_t high = sorted.size();

	while (low < high) {
		std::size_t mid = std::midpoint(low, high);
		if (sorted[mid] == target) {
			return mid;
		}
		if (sorted[mid] < target) {
			low = mid + 1;
		} else {
			high = mid;
		}
	}
	return std::nullopt;
}

int main() {
	std::vector<int> data{3, 8, 15, 23, 42, 64, 91};

	if (auto idx = binary_search(data, 42)) {
		std::println("Found 42 at index {}", *idx);
	}
	std::println("Linear search for 23 -> {}", linear_search(data, 23).value_or(999));
}
```

Two important details keep `binary_search` bug-free:

- We use a half-open range `[low, high)` (starting with `high = sorted.size()`). That avoids unsigned underflow when `mid == 0` and we set `high = mid` instead of `mid - 1`!
- We compute the middle index with **`std::midpoint(low, high)`** (`<numeric>`), which never overflows even for huge indices.

## Insertion Sort (\\(O(n^2)\\))

**Insertion sort** works the way most people sort playing cards in their hand: take the next card and slide it left until it sits in sorted order among the cards before it. It is simple, stable, and very fast on tiny or nearly sorted arrays:

```cpp
#include <cstddef>
#include <print>
#include <span>
#include <vector>

void insertion_sort(std::span<int> items) {
	for (std::size_t i = 1; i < items.size(); ++i) {
		int key = items[i];
		std::size_t j = i;
		while (j > 0 && items[j - 1] > key) {
			items[j] = items[j - 1];
			--j;
		}
		items[j] = key;
	}
}

int main() {
	std::vector<int> nums{9, 4, 7, 1, 5, 2};
	insertion_sort(nums);
	std::println("insertion_sort: {}", nums);
}
```

## Merge Sort (\\(O(n \log n)\\))

For large inputs, \\(O(n^2)\\) slows down quickly. **Merge sort** uses *divide and conquer*:

1. Split the range in half.
2. Recursively sort the left half and the right half.
3. Merge the two sorted halves back together in \\(O(n)\\) time.

Because each level splits the problem in two, there are only \\(\log_2 n\\) levels, giving guaranteed **\\(O(n \log n)\\)** performance even on worst-case input (at the cost of \\(O(n)\\) temporary space):

```cpp
#include <cstddef>
#include <print>
#include <span>
#include <vector>

void merge(std::span<int> items, std::size_t mid, std::vector<int>& scratch) {
	scratch.assign(items.begin(), items.end());
	std::size_t left = 0;
	std::size_t right = mid;
	std::size_t out = 0;

	while (left < mid && right < scratch.size()) {
		if (scratch[left] <= scratch[right]) {
			items[out++] = scratch[left++];
		} else {
			items[out++] = scratch[right++];
		}
	}
	while (left < mid) {
		items[out++] = scratch[left++];
	}
	while (right < scratch.size()) {
		items[out++] = scratch[right++];
	}
}

void merge_sort_impl(std::span<int> items, std::vector<int>& scratch) {
	if (items.size() <= 1) {
		return;
	}
	std::size_t mid = items.size() / 2;
	merge_sort_impl(items.first(mid), scratch);
	merge_sort_impl(items.subspan(mid), scratch);
	merge(items, mid, scratch);
}

void merge_sort(std::span<int> items) {
	std::vector<int> scratch;
	scratch.reserve(items.size());
	merge_sort_impl(items, scratch);
}

int main() {
	std::vector<int> nums{38, 27, 43, 3, 9, 82, 10};
	merge_sort(nums);
	std::println("merge_sort: {}", nums);
}
```

Notice how cleanly `std::span` expresses the recursive halves: `items.first(mid)` and `items.subspan(mid)` slice the array with zero copying! And reusing a single `scratch` buffer avoids allocating a fresh vector on every recursive call.

## Using the Standard Library in Production

Once you understand how searching and sorting work, prefer the standard algorithms in `<algorithm>`—they are heavily tuned and work on any compatible range:

```cpp
#include <algorithm>
#include <print>
#include <vector>

int main() {
	std::vector<int> nums{38, 27, 43, 3, 9, 82, 10};
	std::ranges::sort(nums);
	bool found = std::ranges::binary_search(nums, 43);

	std::println("sorted: {}", nums);
	std::println("contains 43? {}", found);
}
```
