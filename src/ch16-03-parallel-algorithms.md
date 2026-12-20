# Parallel Algorithms

Many algorithms in `<algorithm>` and `<numeric>` accept an execution policy from `<execution>`:

- `std::execution::seq`: Sequential execution.
- `std::execution::par`: Parallel execution across threads.
- `std::execution::par_unseq`: Parallel + SIMD vectorized execution.

```cpp
#include <algorithm>
#include <execution>
#include <numeric>
#include <print>
#include <vector>

int main() {
	std::vector<int> data(1'000'000);
	std::iota(data.begin(), data.end(), 1);

	long long sum = std::reduce(std::execution::par_unseq, data.begin(), data.end(), 0LL);
	std::println("Parallel sum: {}", sum);
}
```

Use `std::reduce` instead of `std::accumulate` when parallelizing reductions, because `std::reduce` is allowed to reorder associative operations across threads. On Linux/GCC, parallel policies require Intel TBB—declare it in `xmake.lua` with `add_syslinks("tbb")` (if installed on your system) or via xmake's package manager:

```lua
add_requires("tbb")

target("parallel_sum")
    set_kind("binary")
    add_files("src/*.cpp")
    add_packages("tbb")
```
