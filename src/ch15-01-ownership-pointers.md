# `std::unique_ptr`, `std::shared_ptr`, and `std::weak_ptr`

## `std::unique_ptr<T>`: Exclusive Ownership

`std::unique_ptr<T>` is the C++ equivalent of Rust's `Box<T>`. It has zero size or speed overhead over a raw pointer, cannot be copied (only moved), and frees its object automatically when it leaves scope:

```cpp
#include <memory>
#include <print>
#include <string>

struct Node {
	std::string name;
	std::unique_ptr<Node> next;
};

int main() {
	auto head = std::make_unique<Node>(Node{"first", nullptr});
	head->next = std::make_unique<Node>(Node{"second", nullptr});

	std::println("{} -> {}", head->name, head->next->name);
}
```

Always construct smart pointers with `std::make_unique` and `std::make_shared` instead of raw `new`.

## `std::shared_ptr<T>` and `std::weak_ptr<T>`: Shared Ownership

Use `std::shared_ptr<T>` (analogous to Rust's `Arc<T>`, since its reference count is atomic and thread-safe) only when multiple owners genuinely share lifetime responsibility. Break cyclic references (such as parent-child graphs or caches) with `std::weak_ptr<T>`, calling `.lock()` to temporarily obtain a `std::shared_ptr<T>` if the object is still alive.
