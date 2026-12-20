# Low-Level and Systems C++23

When working close to memory or calling C libraries, modern C++ provides tools that help avoid undefined behavior (code whose result the language does not define).

## `std::bit_cast` Instead of Type-Punning

Reading a `float` through a `std::uint32_t*` made using `reinterpret_cast` can break C++ type-aliasing rules and cause undefined behavior. Use **`std::bit_cast`** (`<bit>`) to copy the value's bit representation into another trivially copyable type of the same size. It can work during constant evaluation when the types and values meet its requirements. Its generated machine instructions depend on the compiler and target.

```cpp
#include <bit>
#include <cstdint>
#include <print>

int main() {
	constexpr float pi = 3.14159265f;
	constexpr auto bits = std::bit_cast<std::uint32_t>(pi);
	std::println("IEEE-754 bits of pi: 0x{:08X}", bits);
}
```

## C Interoperability

Use `extern "C"` to give function declarations C language linkage, which normally means C-style symbol names. It does not by itself guarantee that every C and C++ type or calling convention is compatible on every platform.

```cpp
extern "C" {
	int c_library_init(int flags);
}
```

Prefer C++ `<c*>` headers (`<cstdint>`, `<cstdio>`, `<cstring>`) in C++ code. Note that C++23 un-deprecated the C compatibility headers (`<stdint.h>`, `<stdio.h>`) specifically for shared C/C++ headers, though pure C++ code should continue using the `<c*>` versions (or `import std;`).
