# Concepts and `requires` Clauses

A **concept** is a named compile-time predicate on template arguments. The `<concepts>` header provides standard concepts like `std::integral`, `std::floating_point`, `std::totally_ordered`, and `std::invocable`, and you can define your own:

```cpp
#include <concepts>
#include <print>

template <typename T>
concept Numeric = std::integral<T> || std::floating_point<T>;

template <Numeric T>
T clamp_zero(T value) {
	return value < T{0} ? T{0} : value;
}

auto add(Numeric auto a, Numeric auto b) {
	return a + b;
}

int main() {
	std::println("clamp_zero(-5) = {}", clamp_zero(-5));
	std::println("add(2, 3.5) = {}", add(2, 3.5));
}
```

Look at the two ways to apply a concept:

1. `template <Numeric T>` constrains `T` directly in the template parameter list.
2. `Numeric auto a` is an **abbreviated function template**—concise, readable, and completely type-checked.

You can also define structural concepts with a `requires` expression that checks valid operations and return types:

```cpp
#include <concepts>
#include <string>

template <typename T>
concept Printable = requires(const T& obj) {
	{ obj.summary() } -> std::convertible_to<std::string>;
};
```

If someone passes a type that lacks `.summary()`, the compiler prints a single clean error saying the `Printable` constraint was not satisfied.
