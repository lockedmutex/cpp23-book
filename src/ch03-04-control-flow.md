# Control Flow and `if consteval`

## `if` with Init-Statements

C++ allows declaring a scoped variable directly inside an `if` or `switch` condition, keeping its lifetime tightly bounded to the branch:

```cpp
#include <map>
#include <print>
#include <string>

int main() {
	std::map<std::string, int> scores{{"alice", 95}, {"bob", 88}};

	if (auto it = scores.find("alice"); it != scores.end()) {
		std::println("Alice scored {}", it->second);
	} else {
		std::println("Alice not found");
	}
}
```

Here `it` is only in scope inside the `if`/`else` block and cannot leak into surrounding code.

## Loops

C++ provides three loop forms:

```cpp
#include <array>
#include <print>

int main() {
	std::array nums{10, 20, 30};

	for (int n : nums) {
		std::println("range-for: {}", n);
	}

	int countdown = 3;
	while (countdown > 0) {
		std::println("while: {}", countdown);
		--countdown;
	}
}
```

Prefer **range-based `for`** (`for (const auto& item : container)`) whenever you traverse a collection—it prevents off-by-one indexing bugs. C++23 also fixes a longstanding lifetime quirk in range-based `for` so temporaries created in the range initializer remain alive for the entire loop!

## `if constexpr` and C++23 `if consteval`

`if constexpr` evaluates a boolean condition at **compile time** and discards the untaken branch (crucial in templates).

C++23 adds `if consteval`, which lets a `constexpr` function choose one implementation during compile-time evaluation and a different (for example, SIMD-accelerated) implementation at runtime:

```cpp
#include <print>

consteval int compile_time_only(int x) {
	return x * 2;
}

constexpr int fast_double(int x) {
	if consteval {
		return compile_time_only(x);
	} else {
		return x + x;
	}
}

int main() {
	constexpr int ct = fast_double(21);
	int rt_input = 21;
	int rt = fast_double(rt_input);
	std::println("ct={} rt={}", ct, rt);
}
```

Notice that `if consteval` takes **no parentheses** around a condition and always uses braces `{}`. Inside the `if consteval` branch, you are guaranteed to be in a *manifestly constant-evaluated* context, so calling a `consteval` function is valid. You can also write `if !consteval { ... }` when you only need a runtime-only branch.

## `[[assume(expr)]]` (C++23)

C++23 standardizes `[[assume(expr)]]` as an optimization hint telling the compiler an invariant holds. The expression `expr` is **not evaluated at runtime** (so never put side effects like `i++` inside it):

```cpp
int divide_by_four(int x) {
	[[assume(x >= 0)]];
	return x / 4;
}
```

Use `[[assume]]` sparingly and only when profiling proves it matters—if the assumed condition is ever false at runtime, the result is **undefined behavior**.
