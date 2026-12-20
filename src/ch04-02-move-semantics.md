# Move Semantics and Value Categories

Deep copying a million-element `std::vector` is expensive when you no longer need the original. **Move semantics** let you transfer ownership of a resource in \\(O(1)\\) time—just copying a pointer and a size—without duplicating heap memory.

```cpp
#include <print>
#include <string>
#include <utility>

int main() {
	std::string s1 = "A long string stored on the heap";
	std::string s2 = std::move(s1);

	std::println("s2 = '{}'", s2);
	std::println("s1.empty() = {}", s1.empty());
}
```

## What `std::move` Actually Does

`std::move(s1)` does **not** move any bytes by itself! It is a compile-time cast that converts an lvalue (`s1`, which has a name and address) into an rvalue reference (`std::string&&`), telling the compiler: *"I am done with `s1`'s current contents; you may steal its internal buffer to construct `s2`."* Note that `std::move` is only a *request*: if you call it on a `const` object, the compiler cannot steal its buffer and quietly falls back to copying.

After being moved from, a standard library object is left in a **valid but unspecified state**. You may safely destroy it or assign a new value to it (`s1 = "fresh";`), but you should not rely on its old contents.

## Value Categories in Plain English

Every expression in C++ has a type and a **value category**:

- **lvalue**: Has a persistent identity/address (e.g., a named variable `x`, or `vec[0]`).
- **prvalue** (*pure rvalue*): A temporary value with no persistent address (e.g., `42`, `std::string("hi")`, or the return value of `make_widget()`).
- **xvalue** (*expiring value*): An object with identity whose resources can be reused (e.g., `std::move(x)`).

When returning a local variable by value from a function, **do not** write `return std::move(local);`. Simply write `return local;`—the compiler is allowed to apply **NRVO** (Named Return Value Optimization) to construct the object directly in the caller's stack frame, and even when it doesn't, C++ automatically treats the returned local as movable. For prvalues like `return std::string{"hi"};`, C++17+ guarantees copy elision completely.

## C++23 Decay Copy: `auto(x)` and `auto{x}`

Sometimes you explicitly want a temporary decayed copy of an expression—for instance, to avoid aliasing when passing an element of a vector to a function that mutates the vector. C++23 adds `auto(x)` and `auto{x}`:

```cpp
#include <print>
#include <vector>

void push_copy(std::vector<int>& v, int value) {
	v.push_back(value);
}

int main() {
	std::vector<int> v{10, 20, 30};
	push_copy(v, auto(v.front()));
	std::println("size = {}, back = {}", v.size(), v.back());
}
```

`auto(v.front())` creates a prvalue copy of `v.front()` before `push_copy` runs, preventing dangling references if `v` reallocates.
