# Sanitizers and Undefined Behavior Detection

Because C++ does not have a runtime borrow checker, **compiler sanitizers** are an essential part of every test run. Both GCC and Clang include them out of the box, and **xmake** gives you built-in modes for every one of them:

- **AddressSanitizer (`mode.asan`)**: Detects out-of-bounds array accesses, use-after-free, use-after-return, and memory leaks.
- **UndefinedBehaviorSanitizer (`mode.ubsan`)**: Detects signed integer overflow, null pointer dereferences, misaligned accesses, and invalid shifts.
- **LeakSanitizer (`mode.lsan`)**: Focuses specifically on finding heap memory leaks.
- **ThreadSanitizer (`mode.tsan`)**: Detects data races across threads (cannot be combined with ASan in the same binary).

Add the sanitizer rules to your `xmake.lua`:

```lua
set_languages("cxx23")
set_warnings("all")
add_rules("mode.debug", "mode.release", "mode.asan", "mode.ubsan", "mode.tsan")

target("tests")
    set_kind("binary")
    add_files("src/*.cpp")
```

Then switch modes and run your program or tests with xmake:

```sh
xmake f -m asan
xmake
xmake run tests
```

To check for undefined behavior or data races, switch to `ubsan` or `tsan`:

```sh
xmake f -m ubsan
xmake run tests
```

Make running sanitized builds a routine step in your workflow—they catch lifetime, memory, and concurrency errors immediately with exact stack traces.
