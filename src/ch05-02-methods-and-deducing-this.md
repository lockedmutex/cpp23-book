# Methods, `const`, and Deducing `this`

In traditional C++, writing a member function that returns a reference to an internal member forced you to duplicate the method up to four times: for `&`, `const&`, `&&`, and `const&&`!

C++23 solves this permanently with **explicit object parameters**, popularly called **deducing `this`**.

```cpp
#include <print>
#include <string>
#include <utility>

class TextBuffer {
	std::string data_;

public:
	explicit TextBuffer(std::string data) : data_(std::move(data)) {}

	template <typename Self>
	auto&& text(this Self&& self) {
		return std::forward_like<Self>(self.data_);
	}
};

int main() {
	TextBuffer buf{"hello"};
	buf.text() += " world";

	const TextBuffer& cref = buf;
	std::println("{}", cref.text());
}
```

Let's examine how `text` works:

1. `this Self&& self` is the first parameter, marked with the `this` keyword. Inside the function body, you access members through `self.data_` instead of implicit `this->data_`.
2. When called on mutable `buf`, `Self` is deduced as `TextBuffer&`, so `std::forward_like<Self>(self.data_)` returns `std::string&`, allowing `buf.text() += " world"`.
3. When called on `const TextBuffer& cref`, `Self` is deduced as `const TextBuffer&`, returning `const std::string&`.
4. When called on a temporary `TextBuffer{"temp"}.text()`, `Self` is `TextBuffer`, returning an rvalue reference `std::string&&` so callers can move out of it.

## Fluent Builders and Simpler CRTP

Deducing `this` also eliminates the boilerplate of the Curiously Recurring Template Pattern (CRTP). A base class can deduce the derived type automatically via `this Self&& self`, and fluent builder methods can return `std::forward<Self>(self)` while preserving the derived type!
