# Function and Class Templates

```cpp
#include <print>
#include <string>

template <typename T>
T largest(const T& a, const T& b) {
	return (a < b) ? b : a;
}

template <typename T, typename U>
struct Pair {
	T first;
	U second;
};

int main() {
	std::println("largest int: {}", largest(10, 25));
	std::println("largest double: {}", largest(3.14, 2.71));

	Pair p{42, std::string{"answer"}};
	std::println("Pair({}, {})", p.first, p.second);
}
```

Notice `Pair p{42, std::string{"answer"}};`—you did not have to spell `Pair<int, std::string>`. **CTAD** (Class Template Argument Deduction) deduces template arguments from constructor or aggregate initializers automatically.

Because the compiler generates specialized machine code for each concrete type at compile time (monomorphization), templates carry zero dynamic dispatch overhead.
