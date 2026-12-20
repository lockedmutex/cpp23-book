# Understanding Ownership, Lifetimes, and Value Semantics

In Rust, ownership and borrowing are enforced by the borrow checker. In C++23, the **same mental model** governs safe code, implemented through **value semantics**, **RAII** (Resource Acquisition Is Initialization), **move semantics**, and **non-owning views** (`std::span`, `std::string_view`).

The key difference is that C++ gives you deterministic destruction and move semantics at zero runtime cost, while relying on disciplined types (like `std::unique_ptr` and `std::vector`) and tooling (warnings and sanitizers) to uphold lifetime invariants. Mastering this chapter is the single biggest step toward writing bug-free C++23.
