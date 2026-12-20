# Sanitizers and Undefined Behavior Detection

Because C++ does not have a runtime borrow checker, **compiler sanitizers** are an essential part of every test run. Both GCC and Clang include them out of the box:

- **AddressSanitizer (`-fsanitize=address`)**: Detects out-of-bounds array accesses, use-after-free, use-after-return, and memory leaks.
- **UndefinedBehaviorSanitizer (`-fsanitize=undefined`)**: Detects signed integer overflow, null pointer dereferences, misaligned accesses, and invalid shifts.
- **ThreadSanitizer (`-fsanitize=thread`)**: Detects data races across threads (cannot be combined with ASan in the same binary).

Run your test suite with ASan and UBSan enabled during development:

```zsh
g++ -std=c++23 -g -O1 -fsanitize=address,undefined -fno-omit-frame-pointer tests.cpp -o tests
./tests
```

Make running sanitized builds a routine step in your workflow—they catch lifetime and memory errors immediately with exact stack traces.
