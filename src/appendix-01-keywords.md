# Appendix A: C++23 Keywords and Operators

## Core Keywords

- **Types & Qualifiers**: `bool`, `char`, `char8_t`, `char16_t`, `char32_t`, `wchar_t`, `short`, `int`, `long`, `signed`, `unsigned`, `float`, `double`, `void`, `auto`, `const`, `volatile`, `mutable`, `constexpr`, `consteval`, `constinit`, `inline`, `static`, `thread_local`, `extern`, `typename`, `decltype`, `sizeof`, `alignas`, `alignof`
- **Structures & OOP**: `struct`, `class`, `union`, `enum`, `public`, `protected`, `private`, `virtual`, `explicit`, `friend`, `this`, `operator`, `using`, `namespace`, `typedef`, `template`, `concept`, `requires`
- **Control Flow**: `if`, `else`, `switch`, `case`, `default`, `for`, `while`, `do`, `break`, `continue`, `return`, `goto`, `try`, `catch`, `throw`, `noexcept`
- **Coroutines & Modules**: `co_await`, `co_return`, `co_yield`, `export`
- **Memory & Casts**: `new`, `delete`, `nullptr`, `static_cast`, `dynamic_cast`, `const_cast`, `reinterpret_cast`, `typeid`
- **Contextual Identifiers**: `override`, `final`, `import`, `module`. `import` and `module` have special meaning in module declarations, but can be identifiers in other contexts.

## Key Modern Operators

- `<=>`: Three-way comparison ("spaceship") operator
- `::`: Scope resolution
- `->` / `.*` / `->*`: Member access through pointers
- `...`: Parameter pack expansion and fold expressions
