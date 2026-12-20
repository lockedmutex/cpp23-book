# Common Collections

The C++ Standard Library offers different ways to store and access groups of values. Some own dynamically allocated memory, some store elements directly, and others are views that do not own data. In this chapter, we cover:

- `std::vector`, `std::array`, and `std::string` (including C++23's `std::string::contains()` and `std::string::resize_and_overwrite()`)
- `std::map`, `std::unordered_map`, and C++23's cache-friendly **`std::flat_map`** and **`std::flat_set`**
- C++23's multidimensional non-owning array view **`std::mdspan`**
