# Diagnostics, `std::unreachable`, and `std::stacktrace`

## `std::unreachable()` (C++23, `<utility>`)

`std::unreachable()` tells the compiler that execution can never reach a particular line. Be very careful: enum values can still be created by casts, even when they do not match a named enumerator. For code that accepts an arbitrary enum value, handle the unexpected case explicitly:

```cpp
#include <stdexcept>

enum class Color { Red, Green, Blue };

int channel_index(Color c) {
	switch (c) {
	case Color::Red:
		return 0;
	case Color::Green:
		return 1;
	case Color::Blue:
		return 2;
	}
	throw std::invalid_argument("Unknown color");
}
```

If you can prove that a code path truly cannot be reached, `std::unreachable()` (C++23, `<utility>`) can help the compiler optimize it. **Executing it causes undefined behavior**, so use it only with a guarantee that every caller respects.

## `std::stacktrace` (C++23, `<stacktrace>`)

C++23 standardizes portable call-stack inspection without platform-specific `backtrace()` or Win32 `CaptureStackBackTrace`:

```cpp
#include <print>
#include <stacktrace>

void report_issue() {
	auto trace = std::stacktrace::current();
	std::println("Call stack:\n{}", trace);
}

int main() {
	report_issue();
}
```

On GCC/libstdc++, link `stdc++exp` in your `xmake.lua` to enable symbol resolution in `<stacktrace>`:

```lua
target("stacktrace_demo")
    set_kind("binary")
    add_files("src/*.cpp")
    add_syslinks("stdc++exp")
```
