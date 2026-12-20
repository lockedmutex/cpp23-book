# Simple Data Structures and Algorithms

A **data structure** is a way of organizing data in memory so certain operations are fast and clear. An **algorithm** is a step-by-step recipe that reads or transforms that data.

You do not need to memorize dozens of tricky pointer tricks to start thinking well about data structures and algorithms. In fact, modern C++23 already ships fast, well-tested containers and algorithms in its standard library—so our goal in this chapter is to build the *intuition* behind them by writing simple versions from scratch and then seeing when to reach for the standard library instead.

In this chapter, we will cover:

- **Big-O intuition**: how to tell whether an algorithm slows down gracefully or hits a wall as input grows
- **Linear structures**: stacks, queues, and a singly linked list built safely with `std::unique_ptr`
- **Searching and sorting**: linear search, binary search, insertion sort, and merge sort
- **Trees, hash maps, and simple graphs**: a binary search tree, word counting with a hash map, and breadth-first search (BFS)

## Big-O Notation in Plain English

When you compare two algorithms, timing them on five items tells you almost nothing. What matters is **how the work grows** as the number of items \\(n\\) becomes large. Computer scientists write that growth rate using **Big-O notation**:

| Big-O | Plain-English Name | Everyday Example |
| :--- | :--- | :--- |
| \\(O(1)\\) | Constant | Looking up `vec[i]` by index |
| \\(O(\log n)\\) | Logarithmic | Binary search on a sorted list (halves the search space each step) |
| \\(O(n)\\) | Linear | Checking every item in a list once |
| \\(O(n \log n)\\) | Linearithmic | Merge sort or `std::ranges::sort` |
| \\(O(n^2)\\) | Quadratic | Comparing every pair of items (such as insertion sort on reversed input) |

Notice the practical gap: for \\(n = 1{,}000{,}000\\) items, an \\(O(\log n)\\) search needs around **20** steps, an \\(O(n)\\) scan needs **1,000,000** steps, and an \\(O(n^2)\\) loop needs roughly **1,000,000,000,000** steps!

## Choosing the Right Standard Container First

In real C++23 code, always start with the simplest container that fits:

- Reach for **`std::vector<T>`** by default—contiguous memory is dramatically friendly to modern CPU caches.
- Reach for **`std::stack`** or **`std::queue`** when your algorithm naturally works last-in/first-out or first-in/first-out.
- Reach for **`std::unordered_map`** (or **`std::flat_map`** for small, read-heavy tables) when you need key-to-value lookup.
- Reach for **`std::map`** or **`std::set`** when you need keys kept in sorted order with frequent insertions and deletions.

With that intuition ready, let's build our first set of data structures!
