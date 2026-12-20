# C Interop Pointers and Explicit Lifetimes

## `std::out_ptr` and `std::inout_ptr` (C++23, `<memory>`)

Many C libraries allocate handles via out-parameters (`int open_handle(Handle** out);`). Before C++23, bridging them into `std::unique_ptr` required awkward temporary raw pointers. C++23's `std::out_ptr` and `std::inout_ptr` automate this safely:

```cpp
#include <cstdio>
#include <memory>

struct FileDeleter {
	void operator()(std::FILE* f) const {
		if (f) {
			std::fclose(f);
		}
	}
};

int fake_c_open(std::FILE** out) {
	*out = std::tmpfile();
	return *out ? 0 : -1;
}

int main() {
	std::unique_ptr<std::FILE, FileDeleter> file;
	if (fake_c_open(std::out_ptr(file)) == 0) {
		std::fputs("C++23 out_ptr works!\n", file.get());
	}
}
```

When the temporary returned by `std::out_ptr(file)` is destroyed at the end of the call, it automatically resets `file` with the pointer written by `fake_c_open`—and `FileDeleter` closes it on scope exit.

## `std::start_lifetime_as<T>` (C++23, `<memory>`)

When reading binary packets from a socket or memory-mapped file into a raw `std::byte` buffer, casting directly to `Header*` previously risked strict-aliasing undefined behavior. C++23's `std::start_lifetime_as<T>(ptr)` begins the lifetime of an implicit-lifetime type `T` in place without overwriting the underlying bytes.
