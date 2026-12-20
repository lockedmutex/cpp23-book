# Maps, Sets, `std::flat_map`, and `std::flat_set`

C++ provides three families of associative containers:

| Container | Backing Structure | Lookup | Cache Locality |
| :--- | :--- | :--- | :--- |
| `std::map` / `std::set` | Red-black tree (node-based) | \\(O(\log n)\\) | Low (pointer chasing) |
| `std::unordered_map` / `set` | Hash table (chained buckets) | \\(O(1)\\) avg | Moderate |
| `std::flat_map` / `std::flat_set` (C++23) | Sorted contiguous vectors | \\(O(\log n)\\) | **Very High** |

## Using `std::flat_map` (C++23, `<flat_map>`)

`std::flat_map` is a container adaptor that stores keys in one contiguous sorted container and values in a parallel contiguous container. For small-to-medium lookup tables or read-heavy workloads, `std::flat_map` often outperforms both `std::map` and `std::unordered_map` while using far less memory:

```cpp
#include <flat_map>
#include <print>
#include <string>

int main() {
	std::flat_map<std::string, int> scores{
		{"Blue", 10},
		{"Yellow", 50},
	};

	scores["Green"] = 25;

	for (const auto& [team, score] : scores) {
		std::println("{}: {}", team, score);
	}
}
```

Use `std::flat_map` when lookups and iteration dominate and insertions are infrequent (inserting into the middle shifts contiguous elements, taking \\(O(n)\\)). Use `std::unordered_map` when you need frequent random insertions into very large maps.
