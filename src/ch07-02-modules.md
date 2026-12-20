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

## Building Modules with xmake

xmake supports C++20/23 modules natively—its default module extension is `.mpp`, and it also accepts `.cppm`, `.ixx`, and `.mxx`. Put your module interface in `src/math.cppm` and your entry point in `src/main.cpp`, then use this `xmake.lua`:

```lua
add_rules("mode.debug", "mode.release")
set_languages("cxx23")
set_warnings("all")

target("modules_demo")
    set_kind("binary")
    add_files("src/*.cppm", "src/*.cpp")
```

xmake automatically scans module dependencies and builds the binary module interfaces in the right order before compiling `main.cpp`.

If a target contains only `.cpp` files and wants to use `import std;` without defining its own module files, turn on the modules build policy explicitly:

```lua
target("import_std_demo")
    set_kind("binary")
    add_files("src/*.cpp")
    set_policy("build.c++.modules", true)
```

> **Note:** Standard library module support depends on your compiler, standard library, and xmake version. Check the [xmake C++ modules examples](https://xmake.io/examples/cpp/cxx-modules.html) and [cppreference compiler support](https://en.cppreference.com/w/cpp/compiler_support/23) if `import std;` is not yet available on your toolchain.
