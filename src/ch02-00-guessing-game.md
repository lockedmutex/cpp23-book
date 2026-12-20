# Programming a Guessing Game

Let's jump right into C++23 by building a classic hands-on project: a number guessing game. The program will generate a random secret integer between 1 and 100, prompt you to enter a guess, tell you whether your guess is too low or too high, and celebrate when you guess correctly.

Along the way, you will meet several foundational C++23 tools: `std::println`, `<random>`, `std::string`, `std::from_chars`, `std::expected`, and the three-way comparison operator `<=>`.

## Setting Up the Project with xmake

Start by creating a new xmake project:

```sh
xmake create -l c++ guessing_game
cd guessing_game
```

Update `xmake.lua` so the project uses C++23 and enables warnings:

```lua
add_rules("mode.debug", "mode.release")
set_languages("cxx23")
set_warnings("all")

target("guessing_game")
    set_kind("binary")
    add_files("src/*.cpp")
```

Run `xmake run` after each step below to see your progress!

## Step 1: Processing a Guess

Start with a program that prompts the user, reads a line of text, and echoes it back:

```cpp
#include <iostream>
#include <print>
#include <string>

int main() {
	std::println("Guess the number!");
	std::print("Please input your guess: ");

	std::string guess;
	if (!std::getline(std::cin, guess)) {
		std::println("Failed to read line.");
		return 1;
	}

	std::println("You guessed: {}", guess);
}
```

Let's walk through what happens here:

- `std::print` works just like `std::println`, except it does not append a trailing newline, keeping the cursor on the same line as the prompt.
- `std::string guess;` declares a mutable, heap-backed UTF-8/byte string initialized to empty. When `main` ends, `guess` automatically frees its memory—you never call `free` or `delete`.
- `std::getline(std::cin, guess)` reads a full line from standard input into `guess`. Evaluating the stream in an `if` condition checks whether reading succeeded (returning `false` on EOF or I/O failure).

## Step 2: Parsing Safely with `std::expected` and `std::from_chars`

Next, we need to convert the user's text into an `int`. Rather than throwing exceptions on invalid input, let's write a small helper returning `std::expected<int, std::string>`—C++23's vocabulary type for "either a valid value or an error":

```cpp
#include <charconv>
#include <expected>
#include <string>
#include <string_view>

std::expected<int, std::string> parse_int(std::string_view text) {
	int value = 0;
	const char* begin = text.data();
	const char* end = text.data() + text.size();
	auto [ptr, ec] = std::from_chars(begin, end, value);

	if (ec != std::errc{} || ptr != end) {
		return std::unexpected("Please type a valid whole number.");
	}
	return value;
}
```

Notice three important modern C++ idioms in `parse_int`:

1. The parameter is `std::string_view` instead of `const std::string&`. A `string_view` is a lightweight, non-owning pair of `(pointer, length)` that avoids copying memory.
2. `auto [ptr, ec] = std::from_chars(...)` uses **structured bindings** to unpack the result struct returned by `std::from_chars`. `from_chars` is locale-independent, non-allocating, and fast.
3. Checking `ptr != end` ensures input like `"42abc"` is rejected instead of silently parsing as `42`. Also note that `std::from_chars` does not skip leading whitespace, so `" 42"` is rejected as invalid. When parsing fails, we return `std::unexpected(...)`, which constructs the error state of `std::expected`.

## Step 3: Generating a Random Secret Number

C++ separates random number **engines** (which produce raw pseudo-random bits) from **distributions** (which shape those bits into a uniform range):

```cpp
#include <random>

int generate_secret() {
	std::random_device rd;
	std::mt19937 engine(rd());
	std::uniform_int_distribution<int> dist(1, 100);
	return dist(engine);
}
```

- `std::random_device` queries the OS for a non-deterministic seed.
- `std::mt19937` is the Mersenne Twister engine seeded with `rd()`.
- `std::uniform_int_distribution<int>(1, 100)` maps engine output uniformly onto the closed interval `[1, 100]`.

## Step 4: Comparing and Looping Until You Win

Now let's combine everything into the complete game, using the C++20/23 three-way comparison operator `<=>` (the "spaceship" operator) to compare `guess` and `secret`:

```cpp
#include <charconv>
#include <compare>
#include <expected>
#include <iostream>
#include <print>
#include <random>
#include <string>
#include <string_view>

std::expected<int, std::string> parse_int(std::string_view text) {
	int value = 0;
	const char* begin = text.data();
	const char* end = text.data() + text.size();
	auto [ptr, ec] = std::from_chars(begin, end, value);

	if (ec != std::errc{} || ptr != end) {
		return std::unexpected("Please type a valid whole number.");
	}
	return value;
}

int main() {
	std::println("Guess the number!");

	std::random_device rd;
	std::mt19937 engine(rd());
	std::uniform_int_distribution<int> dist(1, 100);
	const int secret_number = dist(engine);

	while (true) {
		std::print("Please input your guess: ");

		std::string line;
		if (!std::getline(std::cin, line)) {
			std::println("\nGoodbye!");
			break;
		}

		auto parsed = parse_int(line);
		if (!parsed) {
			std::println("{}", parsed.error());
			continue;
		}

		const int guess = *parsed;
		const auto ordering = guess <=> secret_number;

		if (ordering == std::strong_ordering::less) {
			std::println("Too small!");
		} else if (ordering == std::strong_ordering::greater) {
			std::println("Too big!");
		} else {
			std::println("You win!");
			break;
		}
	}
}
```

Let's examine the final loop:

- `if (!parsed)` checks whether `parse_int` returned an error. If so, `parsed.error()` retrieves the error message and `continue` jumps straight to the next iteration.
- `*parsed` extracts the valid `int` once we know `parsed` holds a value.
- `guess <=> secret_number` produces a `std::strong_ordering` value (`less`, `greater`, or `equal`), making the three-way branch crystal clear.
- When `ordering` is `equal`, we print `"You win!"` and `break` out of the `while (true)` loop.

You have just written a complete, safe, idiomatic C++23 program with zero manual memory management and zero undefined behavior. In the next chapter, we will systematically explore C++23's core building blocks.
