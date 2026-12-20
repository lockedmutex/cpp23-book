# `std::variant` and `std::visit`

A `std::variant<Ts...>` stores one value chosen from a list of types. It normally holds one alternative at a time. In rare cases, an exception during an update can leave it without a value (`valueless_by_exception`). Trying to read the wrong alternative is detected.

Pair `std::variant` with `std::visit` and a tiny `Overloaded` helper to get exhaustive pattern-matching syntax:

```cpp
#include <print>
#include <string>
#include <variant>

template <class... Ts>
struct Overloaded : Ts... {
	using Ts::operator()...;
};

struct Quit {};
struct Move { int x; int y; };
struct Write { std::string text; };

using Message = std::variant<Quit, Move, Write>;

void handle(const Message& msg) {
	std::visit(Overloaded{
		[](const Quit&) { std::println("Quitting."); },
		[](const Move& m) { std::println("Moving to ({}, {}).", m.x, m.y); },
		[](const Write& w) { std::println("Writing: {}", w.text); },
	}, msg);
}

int main() {
	handle(Move{10, 25});
	handle(Write{"hello"});
	handle(Quit{});
}
```

With the specific visitor above, adding a fourth alternative to `Message` without adding a matching lambda causes a compile error. This helps you catch missing cases. A visitor with a general catch-all overload (such as `[](const auto&) {}`) can accept new alternatives without an error. Visiting a variant that is `valueless_by_exception` throws `std::bad_variant_access`.
