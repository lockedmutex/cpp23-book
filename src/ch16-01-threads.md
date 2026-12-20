# `std::jthread` and Cooperative Cancellation

Always prefer **`std::jthread`** (joining thread) over legacy `std::thread`. A `std::jthread` automatically joins in its destructor (preventing accidental `std::terminate` crashes) and carries a built-in **`std::stop_token`** for cooperative cancellation:

```cpp
#include <chrono>
#include <print>
#include <stop_token>
#include <thread>

using namespace std::chrono_literals;

void worker(std::stop_token st) {
	int step = 0;
	while (!st.stop_requested()) {
		std::println("Worker tick {}", ++step);
		std::this_thread::sleep_for(50ms);
	}
	std::println("Worker stopped cleanly.");
}

int main() {
	std::jthread t(worker);
	std::this_thread::sleep_for(130ms);
	t.request_stop();
}
```

When `main` exits (or calls `t.request_stop()`), `st.stop_requested()` becomes `true`, the worker exits its loop cleanly, and `t`'s destructor waits for the thread to finish.
