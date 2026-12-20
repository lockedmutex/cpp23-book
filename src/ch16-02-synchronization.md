# Mutexes, Atomics, Latches, and Semaphores

## Avoiding Deadlocks with `std::scoped_lock`

Prefer a lock object over calling `.lock()` and `.unlock()` yourself. `std::scoped_lock` unlocks automatically when it goes out of scope. When given several mutexes, it uses a deadlock-avoidance algorithm to lock them together, although acquisition is not one atomic operation. `std::unique_lock` is useful with condition variables.

```cpp
#include <mutex>
#include <print>
#include <thread>
#include <vector>

int main() {
	std::mutex mtx;
	int counter = 0;

	{
		std::vector<std::jthread> threads;
		for (int i = 0; i < 4; ++i) {
			threads.emplace_back([&]() {
				for (int j = 0; j < 1000; ++j) {
					std::scoped_lock lock(mtx);
					++counter;
				}
			});
		}
	}

	std::println("Final counter: {}", counter);
}
```

## Atomics and Coordination Primitives

- **`std::atomic<T>`**: Lets threads read and update supported values atomically. Operations are not guaranteed to be lock-free. Check `is_lock_free()` when this matters. By default, operations use `std::memory_order::seq_cst`.
- **`std::latch`**: Single-use countdown barrier—great for waiting until \\(N\\) worker threads finish initialization.
- **`std::barrier`**: Reusable multi-phase synchronization barrier with an optional completion callback.
- **`std::counting_semaphore`**: Bounds concurrent access to a fixed pool of resources (such as database connections).
