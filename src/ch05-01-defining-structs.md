# Defining Structs, Classes, and Rule of Zero

## Designated Initializers

C++20/23 supports **designated initializers** for aggregates, making struct construction self-documenting:

```cpp
#include <cstdint>
#include <print>
#include <string>

struct User {
	bool active = true;
	std::string username;
	std::string email;
	std::uint64_t sign_in_count = 1;
};

int main() {
	User user1{
		.username = "ada",
		.email = "ada@example.com",
	};

	std::println("{} ({}), active={}, logins={}",
		user1.username, user1.email, user1.active, user1.sign_in_count);
}
```

Fields not explicitly listed use their default member initializers (`active = true`, `sign_in_count = 1`). Designated initializers must appear in the same order as the struct's member declarations.

## Classes with Invariants

When a type must maintain an invariant—for example, a `Rectangle` whose width and height are always positive—make the data `private` and provide a constructor or factory:

```cpp
#include <print>
#include <stdexcept>

class Rectangle {
	double width_;
	double height_;

public:
	constexpr Rectangle(double width, double height)
		: width_(width), height_(height) {
		if (width <= 0 || height <= 0) {
			throw std::invalid_argument("Rectangle dimensions must be positive");
		}
	}

	constexpr double area() const {
		return width_ * height_;
	}

	constexpr bool can_hold(const Rectangle& other) const {
		return width_ > other.width_ && height_ > other.height_;
	}
};

int main() {
	constexpr Rectangle rect1{30.0, 50.0};
	constexpr Rectangle rect2{10.0, 40.0};

	std::println("Area: {}", rect1.area());
	std::println("Can rect1 hold rect2? {}", rect1.can_hold(rect2));
}
```

## The Rule of Zero

When your class uses members that already manage their own resources, you usually do not need to write a destructor, copy constructor, copy assignment, move constructor, or move assignment. This is the **Rule of Zero**.

The compiler generates special member functions when the rules allow it. For example, a class containing `std::unique_ptr` cannot normally be copied because `std::unique_ptr` is move-only. Its move operations can still be generated. The Rule of Zero does not mean every class is copyable.

Write custom special member functions when the class's ownership rules require them, such as when you directly manage a low-level OS handle. You can also explicitly delete operations you want to forbid.
