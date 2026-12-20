# Error Handling

C++23 gives you two complementary mechanisms for handling runtime errors, plus new diagnostic tools:

- **`std::expected<T, E>`**: Return recoverable errors explicitly as values—just like Rust's `Result<T, E>`—with zero exception-handling overhead and compile-time visibility in the function signature.
- **Exceptions (`throw` / `try` / `catch`)**: Propagate rare, unexpected failures across deep call stacks without threading error types through every intermediate function.
- **Diagnostics**: `std::unreachable()` for marking impossible paths and `std::stacktrace` for portable call-stack capture.
