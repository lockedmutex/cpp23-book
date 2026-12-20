# Summary

[The C++23 Programming Language](title-page.md)
[Foreword](foreword.md)

# Getting Started

- [Getting Started](ch01-00-getting-started.md)
	- [Installation and Toolchains](ch01-01-installation.md)
	- [Hello, World!](ch01-02-hello-world.md)
	- [Getting Comfortable with xmake](ch01-03-xmake.md)
	- [How C++ Compilation Works (with xmake)](ch01-04-how-compilation-works.md)
- [Programming a Guessing Game](ch02-00-guessing-game.md)
- [Common Programming Concepts](ch03-00-common-programming-concepts.md)
	- [Variables, Constants, and `constexpr`](ch03-01-variables-and-mutability.md)
	- [Data Types and C++23 Literals](ch03-02-data-types.md)
	- [Functions](ch03-03-functions.md)
	- [Control Flow and `if consteval`](ch03-04-control-flow.md)

# Ownership, Types, and Structure

- [Understanding Ownership, Lifetimes, and Value Semantics](ch04-00-understanding-ownership.md)
	- [RAII and Resource Ownership](ch04-01-raii-and-ownership.md)
	- [Move Semantics and Value Categories](ch04-02-move-semantics.md)
	- [References, `std::span`, and `std::string_view`](ch04-03-references-and-views.md)
- [Using Structs and Classes to Structure Related Data](ch05-00-structs-and-classes.md)
	- [Defining Structs, Classes, and Rule of Zero](ch05-01-defining-structs.md)
	- [Methods, `const`, and Deducing `this`](ch05-02-methods-and-deducing-this.md)
	- [Operators: Multidimensional `[]`, `<=>`, and `static ()`](ch05-03-operators.md)
- [Enums, `std::optional`, and `std::variant`](ch06-00-enums-and-sum-types.md)
	- [Scoped Enums and `std::to_underlying`](ch06-01-enums.md)
	- [`std::optional` and Monadic Operations](ch06-02-optional.md)
	- [`std::variant` and `std::visit`](ch06-03-variant.md)
- [Managing Growing Projects with Modules and Namespaces](ch07-00-modules-and-namespaces.md)
	- [Namespaces and Header Hygiene](ch07-01-namespaces.md)
	- [C++20/23 Modules and `import std;`](ch07-02-modules.md)

# Standard Library and Error Handling

- [Common Collections](ch08-00-common-collections.md)
	- [Vectors, Arrays, and Strings](ch08-01-vectors-and-strings.md)
	- [Maps, Sets, `std::flat_map`, and `std::flat_set`](ch08-02-maps-and-flat-containers.md)
	- [Multidimensional Views with `std::mdspan`](ch08-03-mdspan.md)
- [Error Handling](ch09-00-error-handling.md)
	- [Recoverable Errors with `std::expected`](ch09-01-expected.md)
	- [Exceptions, `noexcept`, and Exception Safety](ch09-02-exceptions.md)
	- [Diagnostics, `std::unreachable`, and `std::stacktrace`](ch09-03-diagnostics.md)
- [Generic Types, Concepts, and Templates](ch10-00-generics-and-concepts.md)
	- [Function and Class Templates](ch10-01-templates.md)
	- [Concepts and `requires` Clauses](ch10-02-concepts.md)
	- [Variadic Templates and Fold Expressions](ch10-03-variadics.md)
- [Writing Automated Tests](ch11-00-testing.md)
	- [Compile-Time Checks and Unit Tests](ch11-01-writing-tests.md)
	- [Sanitizers and Undefined Behavior Detection](ch11-02-sanitizers.md)

# Putting It Together and Modern Abstractions

- [An I/O Project: Building a Command-Line Program (`minigrep`)](ch12-00-minigrep-project.md)
- [Functional Features: Lambdas, Ranges, and Coroutines](ch13-00-functional-features.md)
	- [Lambdas and `std::move_only_function`](ch13-01-lambdas.md)
	- [Ranges and C++23 Views](ch13-02-ranges.md)
	- [Lazy Sequences with `std::generator`](ch13-03-generators.md)
- [Compile-Time Programming](ch14-00-compile-time.md)
	- [`constexpr` and `consteval` in C++23](ch14-01-constexpr-consteval.md)
	- [Type Traits and Metaprogramming](ch14-02-type-traits.md)
- [Smart Pointers and Resource Management](ch15-00-smart-pointers.md)
	- [`std::unique_ptr`, `std::shared_ptr`, and `std::weak_ptr`](ch15-01-ownership-pointers.md)
	- [C Interop Pointers and Explicit Lifetimes](ch15-02-interop-and-lifetimes.md)
- [Simple Data Structures and Algorithms](dsa-00-overview.md)
	- [Linear Structures: Stacks, Queues, and Linked Lists](dsa-01-linear-structures.md)
	- [Searching and Sorting](dsa-02-searching-and-sorting.md)
	- [Trees, Hash Maps, and Simple Graph Traversal](dsa-03-trees-and-graphs.md)
- [Fearless Concurrency](ch16-00-concurrency.md)
	- [`std::jthread` and Cooperative Cancellation](ch16-01-threads.md)
	- [Mutexes, Atomics, Latches, and Semaphores](ch16-02-synchronization.md)
	- [Parallel Algorithms](ch16-03-parallel-algorithms.md)

# Design, I/O, and Systems C++

- [Object-Oriented Programming and Value Polymorphism](ch17-00-oop-and-polymorphism.md)
- [Formatting, I/O, and Text Processing](ch18-00-formatting-and-io.md)
- [Low-Level and Systems C++23](ch19-00-low-level-cpp23.md)
- [Final Project: Building a Multithreaded Thread Pool](ch20-00-final-project.md)

# Appendices

- [Appendix A: C++23 Keywords and Operators](appendix-01-keywords.md)
- [Appendix B: C++23 New Features Checklist](appendix-02-cpp23-features.md)
- [Appendix C: Standard Library Headers Map](appendix-03-headers.md)
- [Appendix D: References and Further Reading](appendix-04-references.md)
- [Appendix E: How to Read cppreference](appendix-05-reading-cppreference.md)
