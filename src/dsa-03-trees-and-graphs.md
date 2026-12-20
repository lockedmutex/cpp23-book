# Trees, Hash Maps, and Simple Graph Traversal

When data has hierarchy, fast key lookup, or connections between nodes, linear lists are no longer enough. Let's look at three foundational structures that power real software every day.

## Binary Search Tree (BST)

A **binary search tree** stores each value in a node with up to two children (`left` and `right`) following one simple rule:

- Everything in the **left** subtree is **smaller** than the node.
- Everything in the **right** subtree is **larger** than the node.

Because of that rule, searching follows a single path down the tree—taking \\(O(\log n)\\) steps when the tree is balanced (and \\(O(n)\\) in the worst case if values are inserted already sorted!).

```cpp
#include <memory>
#include <print>

class IntBst {
	struct Node {
		int value;
		std::unique_ptr<Node> left;
		std::unique_ptr<Node> right;
	};

	std::unique_ptr<Node> root_;

	static void insert_into(std::unique_ptr<Node>& node, int value) {
		if (!node) {
			node = std::make_unique<Node>(Node{value, nullptr, nullptr});
			return;
		}
		if (value < node->value) {
			insert_into(node->left, value);
		} else if (value > node->value) {
			insert_into(node->right, value);
		}
	}

	static bool contains_in(const Node* node, int target) {
		if (!node) {
			return false;
		}
		if (target == node->value) {
			return true;
		}
		return target < node->value
			? contains_in(node->left.get(), target)
			: contains_in(node->right.get(), target);
	}

	static void print_in_order(const Node* node) {
		if (!node) {
			return;
		}
		print_in_order(node->left.get());
		std::print("{} ", node->value);
		print_in_order(node->right.get());
	}

public:
	void insert(int value) {
		insert_into(root_, value);
	}

	bool contains(int target) const {
		return contains_in(root_.get(), target);
	}

	void print_sorted() const {
		print_in_order(root_.get());
		std::println("");
	}
};

int main() {
	IntBst tree;
	for (int v : {50, 30, 70, 20, 40, 60, 80}) {
		tree.insert(v);
	}
	tree.print_sorted();
	std::println("contains 40? {}, contains 99? {}", tree.contains(40), tree.contains(99));
}
```

Visiting `left`, then the node itself, then `right` is called an **in-order traversal**—and on a BST, it always prints values in sorted ascending order! Standard `std::set` and `std::map` use *self-balancing* trees (red-black trees) so lookups stay \\(O(\log n)\\) even if you insert sorted data.

## Hash Maps in Action: Word Frequency

A **hash map** passes each key through a hash function to jump directly to a bucket in memory, giving **\\(O(1)\\) average** lookup and insertion. Counting word frequencies takes only a few lines with `std::unordered_map`:

```cpp
#include <print>
#include <string>
#include <unordered_map>
#include <vector>

int main() {
	std::vector<std::string> words{"cpp", "xmake", "cpp", "ranges", "cpp", "xmake"};
	std::unordered_map<std::string, int> counts;

	for (const auto& word : words) {
		++counts[word];
	}

	for (const auto& [word, count] : counts) {
		std::println("{}: {}", word, count);
	}
}
```

When `word` is not yet in `counts`, `counts[word]` default-initializes its value to `0` and `++` bumps it to `1`. Note that hash map iteration order is unspecified—switch to `std::map` or `std::flat_map` if you want sorted keys.

## Graphs and Breadth-First Search (BFS)

A **graph** models connections between things: cities and roads, web pages and links, or tasks and dependencies. The simplest way to store a graph is an **adjacency list**—for each node, a `std::vector` of its neighbors.

**Breadth-First Search (BFS)** explores a graph ring by ring outward from a starting node using a `std::queue`. Because it visits closer nodes before farther ones, BFS automatically finds the **shortest path** (fewest edges) in an unweighted graph:

```cpp
#include <cstddef>
#include <print>
#include <queue>
#include <vector>

std::vector<int> bfs_distances(const std::vector<std::vector<std::size_t>>& graph, std::size_t start) {
	std::vector<int> dist(graph.size(), -1);
	std::queue<std::size_t> q;

	dist[start] = 0;
	q.push(start);

	while (!q.empty()) {
		std::size_t current = q.front();
		q.pop();

		for (std::size_t neighbor : graph[current]) {
			if (dist[neighbor] == -1) {
				dist[neighbor] = dist[current] + 1;
				q.push(neighbor);
			}
		}
	}
	return dist;
}

int main() {
	std::vector<std::vector<std::size_t>> graph{
		{1, 2},
		{0, 3},
		{0, 3},
		{1, 2, 4},
		{3},
	};

	auto distances = bfs_distances(graph, 0);
	for (std::size_t node = 0; node < distances.size(); ++node) {
		std::println("distance from 0 to {}: {}", node, distances[node]);
	}
}
```

BFS visits every reachable node and edge at most once, so its time complexity is \\(O(V + E)\\), where \\(V\\) is the number of nodes (vertices) and \\(E\\) is the number of edges.

With these fundamentals under your belt, you are ready to explore concurrency in the next chapter!
