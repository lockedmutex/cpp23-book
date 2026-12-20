# RAII and Resource Ownership

In C++, every resource—heap memory, an open file handle, a network socket, a mutex lock—should be owned by a stack-allocated object whose **constructor** acquires the resource and whose **destructor** releases it. This pattern is called **RAII** (*Resource Acquisition Is Initialization*).

```cpp
#include <fstream>
#include <print>
#include <string>

void write_greeting(const std::string& path) {
	std::ofstream file(path);
	if (!file) {
		std::println("Could not open {}", path);
		return;
	}
	file << "Hello, C++23!\n";
}

int main() {
	write_greeting("greeting.txt");
}
```

Look closely at `write_greeting`: there is no `file.close()` call! When `file` goes out of scope at the closing brace `}`—whether via normal return or because an exception was thrown—`std::ofstream`'s destructor automatically flushes and closes the operating system file descriptor.

## Stack vs. Heap

- **Stack allocation** is the default in C++: `int x = 5;`, `std::array<int, 100> buf;`, and `std::string s = "hi";` all place their control objects on the stack. Destruction happens in strict reverse order of construction.
- **Heap allocation** is managed *inside* owning standard types (`std::vector`, `std::string`, `std::unique_ptr`). In modern C++23, you should almost never write raw `new` or `delete`.

## Value Semantics

When you copy a `std::vector<int>` or `std::string`, C++ performs a **deep copy** by default:

```cpp
#include <print>
#include <vector>

int main() {
	std::vector<int> a{1, 2, 3};
	std::vector<int> b = a;
	b.push_back(4);

	std::println("a.size() = {}, b.size() = {}", a.size(), b.size());
}
```

Mutating `b` does not affect `a` because `a` and `b` own independent buffers. Value semantics prevent accidental aliasing bugs that plague reference-by-default languages.
