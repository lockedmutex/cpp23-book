# C++20/23 Modules and `import std;`

Traditional `#include` copy-pastes text into every `.cpp` file, forcing the compiler to re-parse the same headers hundreds of times and allowing macros to leak across files. **Modules** replace textual inclusion with compiled binary module interfaces (BMIs).

## Defining a Module

A module interface unit (typically named `math.cppm` or `math.ixx`) explicitly marks what is public using `export`:

```cpp
export module myapp.math;

int internal_helper(int x) {
	return x * 2;
}

export int double_and_add(int a, int b) {
	return internal_helper(a) + b;
}
```

`internal_helper` is completely invisible to importers—only symbols marked `export` form the module's public API. Macros defined inside a module never leak out.

## Importing a Module and `import std;`

```cpp
import std;
import myapp.math;

int main() {
	std::println("Result: {}", double_and_add(10, 5));
}
```

C++23 standardizes two standard library modules:

- **`import std;`**: Exports all C++ standard library declarations in `namespace std` (and global `operator new`/`delete`).
- **`import std.compat;`**: Exports everything in `std` plus the C global-namespace names (like `::printf`, `::memcpy`) for codebases migrating from C headers.

CMake 3.28+ supports modules natively via `FILE_SET CXX_MODULES`, and xmake supports them automatically when you add `.cppm` files to `add_files`.
