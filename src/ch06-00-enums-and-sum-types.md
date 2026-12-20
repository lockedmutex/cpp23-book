# Enums, `std::optional`, and `std::variant`

In Rust, enums can carry data directly, powering `Option<T>` and `Result<T, E>`. In C++23, those same algebraic data types are split into three clean, composable tools:

- **`enum class`** for type-safe closed sets of named constants
- **`std::optional<T>`** for values that may be absent (replacing null pointers and magic `-1` sentinels)
- **`std::variant<Ts...>`** for type-safe tagged unions that hold one of several alternative types
