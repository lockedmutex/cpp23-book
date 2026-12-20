# Linear Structures: Stacks, Queues, and Linked Lists

Linear data structures arrange items in a sequence. What separates them is **which end you add to and remove from**, and **whether items sit side by side in memory**.

## Stacks (Last In, First Out)

Think of a stack of plates: you place a new plate on top and take the top plate off first. That discipline is called **LIFO** (*Last In, First Out*).

A classic use for a stack is checking whether parentheses, brackets, and braces are balanced:

```cpp
#include <print>
#include <stack>
#include <string_view>

bool is_balanced(std::string_view text) {
	std::stack<char> open;
	for (char ch : text) {
		if (ch == '(' || ch == '[' || ch == '{') {
			open.push(ch);
		} else if (ch == ')' || ch == ']' || ch == '}') {
			if (open.empty()) {
				return false;
			}
			char top = open.top();
			open.pop();
			bool match = (ch == ')' && top == '(')
				|| (ch == ']' && top == '[')
				|| (ch == '}' && top == '{');
			if (!match) {
				return false;
			}
		}
	}
	return open.empty();
}

int main() {
	std::println("([{{}}]) -> {}", is_balanced("([{}])"));
	std::println("([)]   -> {}", is_balanced("([)]"));
}
```

Every `push`, `top`, and `pop` on `std::stack` runs in \\(O(1)\\) time, so scanning a string of length \\(n\\) takes \\(O(n)\\) time. Notice we use `{{}}` inside the format string in `std::println` because literal curly braces must be doubled in format strings.

## Queues (First In, First Out)

Think of a line at a coffee shop: the first person to join the line is the first person served. That discipline is **FIFO** (*First In, First Out*).

```cpp
#include <print>
#include <queue>
#include <string>

int main() {
	std::queue<std::string> jobs;
	jobs.push("invoice.pdf");
	jobs.push("report.pdf");
	jobs.push("slides.pdf");

	while (!jobs.empty()) {
		std::println("Printing: {}", jobs.front());
		jobs.pop();
	}
}
```

`std::queue` uses `std::deque` under the hood by default, giving \\(O(1)\\) `push` at the back and \\(O(1)\\) `pop` from the front. You will see `std::queue` again in the graph traversal section later in this chapter and inside our thread pool in Chapter 21.

## A Singly Linked List with `std::unique_ptr`

Unlike `std::vector`, a **linked list** stores each value inside its own small heap node holding a pointer to the next node. Inserting or removing at the front takes \\(O(1)\\) time without shifting other elements, at the cost of \\(O(n)\\) random lookup and poorer cache locality.

In C++23, we own each node with `std::unique_ptr`—zero raw `new` and zero raw `delete`:

```cpp
#include <cstddef>
#include <memory>
#include <optional>
#include <print>
#include <utility>

template <typename T>
class LinkedList {
	struct Node {
		T value;
		std::unique_ptr<Node> next;
	};

	std::unique_ptr<Node> head_;
	std::size_t size_ = 0;

public:
	~LinkedList() {
		while (head_) {
			head_ = std::move(head_->next);
		}
	}

	LinkedList() = default;
	LinkedList(const LinkedList&) = delete;
	LinkedList& operator=(const LinkedList&) = delete;
	LinkedList(LinkedList&&) noexcept = default;
	LinkedList& operator=(LinkedList&&) noexcept = default;

	void push_front(T value) {
		head_ = std::make_unique<Node>(Node{std::move(value), std::move(head_)});
		++size_;
	}

	std::optional<T> pop_front() {
		if (!head_) {
			return std::nullopt;
		}
		T value = std::move(head_->value);
		head_ = std::move(head_->next);
		--size_;
		return value;
	}

	std::size_t size() const noexcept {
		return size_;
	}

	void print_all() const {
		const Node* current = head_.get();
		while (current != nullptr) {
			std::print("{} -> ", current->value);
			current = current->next.get();
		}
		std::println("null");
	}
};

int main() {
	LinkedList<int> list;
	list.push_front(30);
	list.push_front(20);
	list.push_front(10);
	list.print_all();

	if (auto first = list.pop_front()) {
		std::println("Popped: {}, remaining size: {}", *first, list.size());
	}
	list.print_all();
}
```

Look closely at three smart design details:

1. **Iterative destructor**: If we relied on the default destructor for a list with 1,000,000 nodes, destroying `head_` would recursively destroy `head_->next`, potentially overflowing the call stack. Moving `head_->next` into `head_` inside a `while` loop destroys nodes one by one in constant stack space!
2. **`std::optional<T> pop_front()`**: Returning `std::optional` makes popping from an empty list completely safe instead of undefined behavior.
3. **Non-owning observer pointer**: `print_all` walks the list with a `const Node*` obtained via `.get()`. Raw pointers are fine when they *do not own* memory and never outlive the owner.

In day-to-day C++23, `std::vector` is usually faster even for small insertions, because CPUs prefetch contiguous memory so efficiently—but building a linked list once teaches you ownership and pointer movement like nothing else.
