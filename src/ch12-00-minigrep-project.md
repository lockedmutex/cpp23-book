# An I/O Project: Building a Command-Line Program (`minigrep`)

Just as Chapter 12 of *The Rust Programming Language* ties together I/O, error handling, and modularity by building `minigrep`, let's build a clean C++23 version of `minigrep`. It takes a search query and a file path on the command line, reads the file, and prints every line containing the query—with optional case-insensitive matching via an environment flag (`IGNORE_CASE`).

## Step 1: Parsing Arguments into a `Config` Struct

Start by creating the project with `xmake create -l c++ minigrep`, setting `set_languages("cxx23")` and `set_warnings("all")` in `xmake.lua`. Rather than indexing raw `char* argv[]` directly throughout `main`, wrap `(argc, argv)` in a `std::span` and return `std::expected<Config, std::string>`:

```cpp
#include <cstddef>
#include <cstdio>
#include <cstdlib>
#include <expected>
#include <fstream>
#include <print>
#include <span>
#include <sstream>
#include <string>
#include <string_view>
#include <vector>

struct Config {
	std::string query;
	std::string file_path;
	bool ignore_case = false;

	static std::expected<Config, std::string> parse(std::span<char*> args) {
		if (args.size() < 3) {
			return std::unexpected("Usage: minigrep <query> <file_path>");
		}
		return Config{
			.query = args[1],
			.file_path = args[2],
			.ignore_case = std::getenv("IGNORE_CASE") != nullptr,
		};
	}
};
```

Look how clean that is: `Config::parse` validates argument count, reads the optional `IGNORE_CASE` environment variable, and returns either a populated `Config` or a user-friendly usage message.

## Step 2: Reading the File and Searching Lines

Next, separate file reading from the pure search logic so the search function is trivial to unit-test without touching the filesystem:

```cpp
std::expected<std::string, std::string> read_file(const std::string& path) {
	std::ifstream file(path);
	if (!file) {
		return std::unexpected("Could not open file: " + path);
	}
	std::ostringstream buffer;
	buffer << file.rdbuf();
	return buffer.str();
}

std::string to_lower_ascii(std::string_view input) {
	std::string out(input);
	for (char& ch : out) {
		if (ch >= 'A' && ch <= 'Z') {
			ch = static_cast<char>(ch - 'A' + 'a');
		}
	}
	return out;
}

std::vector<std::string_view> search_lines(std::string_view query,
	std::string_view contents,
	bool ignore_case) {
	std::vector<std::string_view> matches;
	std::string lowered_query = ignore_case ? to_lower_ascii(query) : std::string{};

	std::size_t start = 0;
	while (start < contents.size()) {
		std::size_t end = contents.find('\n', start);
		std::string_view line = (end == std::string_view::npos)
			? contents.substr(start)
			: contents.substr(start, end - start);

		bool matched = ignore_case
			? to_lower_ascii(line).contains(lowered_query)
			: line.contains(query);

		if (matched) {
			matches.push_back(line);
		}

		if (end == std::string_view::npos) {
			break;
		}
		start = end + 1;
	}
	return matches;
}
```

Notice two idiomatic C++23 touches:

- `search_lines` returns a vector of views into `contents`. The views do not copy the matching lines, but the vector and case-insensitive matching may allocate memory. Keep `contents` alive while using the views.
- `line.contains(query)` uses C++23's `std::string_view::contains`.

## Step 3: Wiring `main` Together

```cpp
int main(int argc, char* argv[]) {
	auto config = Config::parse({argv, static_cast<std::size_t>(argc)});
	if (!config) {
		std::println(stderr, "{}", config.error());
		return 1;
	}

	auto contents = read_file(config->file_path);
	if (!contents) {
		std::println(stderr, "Application error: {}", contents.error());
		return 1;
	}

	for (std::string_view line : search_lines(config->query, *contents, config->ignore_case)) {
		std::println("{}", line);
	}
}
```

Notice `std::println(stderr, ...)`—`<print>` supports writing directly to any `FILE*` stream (such as `stderr`) so error messages never pollute piped standard output.

Run it with xmake by passing the query and file path after the target name:

```sh
xmake run minigrep to poem.txt
IGNORE_CASE=1 xmake run minigrep to poem.txt
```

Note that `Config::parse` checks whether `IGNORE_CASE` is *set* (`std::getenv("IGNORE_CASE") != nullptr`), so even `IGNORE_CASE=0` enables case-insensitive matching. In a larger CLI tool, you would inspect the variable's value or add a `--ignore-case` flag.
