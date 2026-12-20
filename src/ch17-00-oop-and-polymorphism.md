# Object-Oriented Programming and Value Polymorphism

C++ supports classic runtime inheritance (`virtual` functions), but modern C++23 encourages choosing the **lightest** form of polymorphism that fits your problem:

1. **Static polymorphism (Concepts + Templates / Deducing `this`)**: Zero runtime overhead when types are known at compile time.
2. **Closed-set runtime polymorphism (`std::variant` + `std::visit`)**: Value semantics, stack allocation, and exhaustive dispatch when the set of types is fixed.
3. **Open-set runtime polymorphism (`virtual` interfaces + `std::unique_ptr`)**: Extensible plugin hierarchies where callers can add new types without recompiling your library.

## Clean `virtual` Interfaces

When you do use inheritance, follow four strict rules:

- Always give polymorphic base classes a `virtual ~Base() = default;` destructor.
- Always mark overriding methods `override` (or `final`) so the compiler catches signature mismatches.
- Delete or protect copy operations on polymorphic bases to prevent object slicing.
- Store polymorphic objects via `std::unique_ptr<Base>`, never by value in a `std::vector<Base>`.

```cpp
#include <memory>
#include <print>
#include <vector>

struct Drawable {
	virtual ~Drawable() = default;
	virtual void draw() const = 0;
};

struct Button final : Drawable {
	void draw() const override {
		std::println("[Button]");
	}
};

struct TextBox final : Drawable {
	void draw() const override {
		std::println("[TextBox]");
	}
};

int main() {
	std::vector<std::unique_ptr<Drawable>> widgets;
	widgets.push_back(std::make_unique<Button>());
	widgets.push_back(std::make_unique<TextBox>());

	for (const auto& w : widgets) {
		w->draw();
	}
}
```
