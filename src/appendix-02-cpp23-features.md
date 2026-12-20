# Appendix B: C++23 New Features Checklist

## Major Core Language Additions

| Feature | Summary |
| :--- | :--- |
| Explicit object parameter (Deducing `this`) | `auto f(this Self&& self)` unifies `const`/ref overloads, simplifies CRTP, enables recursive lambdas |
| `if consteval` / `if !consteval` | Branch cleanly between compile-time and runtime paths in `constexpr` functions |
| Multidimensional `operator[]` | `m[row, col]` directly in user types and `std::mdspan` |
| `static operator()` / `static operator[]` | Stateless callables and lambdas without implicit `this` |
| `auto(x)` and `auto{x}` | Language-level decay-copy prvalue expressions |
| `uz` / `z` literal suffixes | `std::size_t` and signed size integer literals (`0uz`, `1z`) |
| `[[assume(expr)]]` | Standardized compiler optimization assumption attribute |
| `#elifdef`, `#elifndef`, `#warning` | Preprocessor directives aligned with C23 |
| Extended range-based `for` lifetime | Temporaries in range-for initializers stay alive for the whole loop |
| `static_assert(false)` in templates | Deferred until branch instantiation (DR applied back to earlier modes too) |
| UTF-8 source portability & `\N{...}` | Named universal character escapes and portable UTF-8 source encoding |

## Major Standard Library Additions

| Feature | Header | Summary |
| :--- | :--- | :--- |
| `std::print` / `std::println` | `<print>` | Type-safe, compile-time checked formatted output |
| `std::expected<T, E>` | `<expected>` | Value-or-error return type with monadic operations |
| `std::optional` monadic ops | `<optional>` | `.and_then()`, `.transform()`, `.or_else()` |
| `std::mdspan` | `<mdspan>` | Non-owning multidimensional array view |
| `std::flat_map` / `std::flat_set` | `<flat_map>`, `<flat_set>` | Contiguous sorted associative container adaptors |
| `std::generator<T>` | `<generator>` | Standard synchronous coroutine range generator |
| `std::stacktrace` | `<stacktrace>` | Portable runtime call-stack capture |
| `std::move_only_function` | `<functional>` | Type-erased wrapper supporting move-only callables |
| `std::ranges::to` & new views | `<ranges>` | `zip`, `enumerate`, `chunk`, `slide`, `stride`, `cartesian_product`, `join_with`, `repeat` |
| `std::ranges::fold_left` / `contains` | `<algorithm>` | Constrained range folds, `contains`, `starts_with`, `ends_with`, `find_last` |
| `std::unreachable()` / `std::to_underlying()` | `<utility>` | Impossible-path marker and clean scoped-enum conversion |
| `std::byteswap()` | `<bit>` | Endianness byte reversal |
| `std::out_ptr` / `std::inout_ptr` | `<memory>` | Safe smart-pointer interop with C out-parameter APIs |
| `std::start_lifetime_as<T>` | `<memory>` | Explicit lifetime start for implicit-lifetime types |
| `<stdfloat>` | `<stdfloat>` | Optional `float16_t`, `float32_t`, `float64_t`, `float128_t`, `bfloat16_t` |
| `<spanstream>` | `<spanstream>` | Zero-allocation stream I/O over `std::span<char>` |
| `import std;` / `import std.compat;` | Module | Standardized Standard Library modules |
