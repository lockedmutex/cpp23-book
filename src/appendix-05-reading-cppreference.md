# Appendix E: How to Read cppreference

When you meet a C++ function or type that you do not know, **cppreference** can help. It is a detailed reference for the C++ language and its standard library. It is useful while learning, but its pages can look crowded at first. This guide shows you how to read the most important parts.

Start at [the C++ reference homepage](https://en.cppreference.com/w/cpp). The website also covers the C language, so make sure you are reading a **C++** page. Use the search box to look up a name such as `std::vector` or `std::string_view::contains`.

## 1. Find the name and header

Open the page for [`std::vector::push_back`](https://en.cppreference.com/w/cpp/container/vector/push_back). `std::` means the name belongs to the standard library's `std` namespace. `vector` is the container type. `push_back` is a member function that you call on a vector.

Near the top of a standard-library page, look for the **header**. For this example it is `<vector>`. Your program needs `#include <vector>` before using `std::vector`. A header is a file that makes library declarations available to your program.

## 2. Read function signatures

The `push_back` page lists forms of the function that look like these (with extra details omitted):

```cpp
void push_back(const T& value);
void push_back(T&& value);
```

Each form is called an **overload**. The compiler chooses a suitable overload for the argument you give it.

Read the first line from left to right. `void` says that the function returns no value. `push_back` is its name. `const T& value` is its input. `T` stands for the vector's element type, such as `int`. The `&` means the function receives a reference, and `const` means it cannot change the value through that reference. In the second line, `T&&` is an rvalue reference, which can help the vector move a value into its storage.

You will also see numbered entries such as `(1)` and `(2)`. They distinguish the overloads that the page describes. Some pages show template parameters, constraints, and other details above the signatures. You can return to those details as you learn more C++.

## 3. Check which C++ version supports it

Look for labels such as **since C++11**, **since C++23**, or **until C++20**. They tell you which language-standard versions include a particular declaration or behavior. A function available *since C++23* needs C++23 or later.

You may see **`constexpr`** beside a function. This means the function can be used during compile-time evaluation when the other requirements are met. It does not mean every call runs at compile time. **`noexcept`** tells you about a function's exception specification. **`[[nodiscard]]`** asks the compiler to warn when you discard a result in situations covered by the attribute.

Even with `-std=c++23`, your compiler and standard library might not yet provide every C++23 feature. Check [cppreference's C++23 compiler-support table](https://en.cppreference.com/w/cpp/compiler_support/23) and your toolchain's documentation. Compiler support and standard-library support can differ.

## 4. Read the rest of the reference page

Most library pages have some or all of these sections:

| Section | What it tells you |
| --- | --- |
| **Description** | What the function or type does. Start here after the name and signature. |
| **Parameters** | What inputs you must pass and what they mean. |
| **Return value** | What you get back. A `void` function has no return value. |
| **Complexity** | Roughly how the time or work grows as the input gets bigger. |
| **Exceptions** | When an operation may throw, or what exception guarantees apply. |
| **Notes** | Extra rules or practical details worth knowing. |
| **Example** | A small program demonstrating usage. |
| **See also** | Related functions and types you may want to explore. |
| **Defect reports** | Fixes or clarifications to older wording of the C++ standard. |

Some pages also discuss **iterator invalidation**. An iterator points to a position in a container. An operation such as growing a vector may make previously saved iterators, pointers, and references unusable. Read that section before keeping an iterator across changes to a container.

For `vector::push_back`, the complexity is **amortized constant time**. This means adding one element is usually fast. Sometimes the vector has to allocate a larger block of memory and move its existing elements. Across many insertions, the average cost per insertion stays small. The notation `O(1)` is shorthand for a cost that does not grow with the number of elements, under the stated assumptions.

Try this complete example:

```cpp
#include <iostream>
#include <vector>

int main() {
    std::vector<int> numbers{10, 20};
    numbers.push_back(30);
    std::cout << numbers.size() << '\n'; // Prints 3
}
```

## 5. Practice with a C++23 function

Open [`std::basic_string_view::contains`](https://en.cppreference.com/w/cpp/string/basic_string_view/contains). You can call it on a `std::string_view` to check whether some text appears inside it. The function was added in **C++23**. Look for the header `<string_view>`, its overloads, its parameter descriptions, and its `bool` return value (`true` or `false`).

```cpp
#include <iostream>
#include <string_view>

int main() {
    std::string_view text = "Learning C++23";
    std::cout << std::boolalpha << text.contains("C++") << '\n'; // true
}
```

`std::string_view` reads text owned elsewhere. It does not own or keep the characters alive. A view into a temporary or destroyed string can become invalid, so also read the main [`std::basic_string_view` page](https://en.cppreference.com/w/cpp/string/basic_string_view) when using one.

## 6. Understand common symbols and labels

| What you see | Meaning in simple terms |
| --- | --- |
| `std::` | The name is inside the standard-library namespace. |
| `T` | A placeholder for a type in a template. |
| `&` | A reference to an existing object. |
| `&&` | An rvalue reference, often used to support moving values. |
| `const` | The object cannot be modified through that declaration. |
| `constexpr` | May take part in compile-time evaluation when permitted. |
| `noexcept` | Describes whether an exception is allowed to escape. |
| `[[nodiscard]]` | Encourages you to use the returned result. |
| `requires` | States a condition a template argument must satisfy. |
| `O(n)` | The work can grow roughly in proportion to the input size. |
| **Undefined behavior** | The C++ standard gives no requirements for what happens. Avoid it. |

You might also find **feature-test macros** in a feature's notes. Programs can check them to find out whether the library advertises support for a feature. For example, the `__cpp_lib_string_contains` macro is associated with the C++23 `contains` functions:

```cpp
#include <version>

#if defined(__cpp_lib_string_contains) && __cpp_lib_string_contains >= 202011L
// The standard library advertises the string contains feature.
#endif
```

The number in the macro is a feature version, not a calendar date you need to remember. A listed feature macro does not replace testing the program with the compiler and standard library that you plan to use.

## 7. A quick checklist for any page

When you look up something new, ask yourself:

1. What is the full name, and which header do I include?
2. Which C++ version introduced it?
3. Which arguments does it take, and what does it return?
4. Does it change anything or make iterators, views, or references invalid?
5. What do the complexity and exception sections tell me?
6. Can I compile a small example with my own toolchain?

You do not need to understand every sentence on your first visit. Start with the name, header, description, and example, then check the specific rules that matter for your code.
