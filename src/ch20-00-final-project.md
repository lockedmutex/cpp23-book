# Final Project: Building a Multithreaded Thread Pool

To close out the book, let's build a small, educational C++23 **thread pool**. A thread pool keeps worker threads ready to run jobs. This example brings together `std::jthread`, `std::stop_token`, `std::condition_variable_any`, `std::mutex`, `std::move_only_function`, and `std::latch`.

It supports move-only jobs and waits for worker threads to finish during destruction. For simplicity, callers must stop submitting jobs before destruction begins, and jobs must handle their own exceptions.

```cpp
#include <condition_variable>
#include <cstddef>
#include <functional>
#include <latch>
#include <mutex>
#include <print>
#include <queue>
#include <stdexcept>
#include <stop_token>
#include <thread>
#include <vector>

class ThreadPool {
	std::mutex mutex_;
	std::condition_variable_any cv_;
	std::queue<std::move_only_function<void()>> tasks_;
	std::vector<std::jthread> workers_;

	void worker_loop(std::stop_token st) {
		while (true) {
			std::move_only_function<void()> task;
			{
				std::unique_lock lock(mutex_);
				cv_.wait(lock, st, [this]() { return !tasks_.empty(); });
				if (st.stop_requested() && tasks_.empty()) {
					return;
				}
				task = std::move(tasks_.front());
				tasks_.pop();
			}
			task();
		}
	}

public:
	explicit ThreadPool(std::size_t thread_count) {
		if (thread_count == 0) {
			throw std::invalid_argument("ThreadPool needs at least one worker");
		}
		workers_.reserve(thread_count);
		for (std::size_t i = 0; i < thread_count; ++i) {
			workers_.emplace_back([this](std::stop_token st) {
				worker_loop(st);
			});
		}
	}

	void submit(std::move_only_function<void()> task) {
		{
			std::scoped_lock lock(mutex_);
			tasks_.push(std::move(task));
		}
		cv_.notify_one();
	}
};

int main() {
	constexpr int job_count = 8;
	std::latch done(job_count);

	{
		ThreadPool pool(4);
		for (int i = 1; i <= job_count; ++i) {
			pool.submit([i, &done]() {
				std::println("Executing job {}", i);
				done.count_down();
			});
		}
		done.wait();
	}

	std::println("All jobs finished and pool shut down cleanly.");
}
```

Here is how the main parts work:

1. **Member declaration order matters**: `workers_` is declared last, so its threads are joined before `tasks_`, `cv_`, and `mutex_` are destroyed. Each `std::jthread` destructor requests stop and joins its thread.
2. **`std::condition_variable_any::wait(lock, st, pred)`** wakes when work is ready or stop is requested. A worker exits when stop has been requested and the queue is empty, so already queued jobs can finish.
3. **`std::move_only_function<void()>`** lets callers submit lambdas capturing `std::unique_ptr`, file handles, or promises without copying.
4. **`std::latch done(job_count)`** cleanly blocks `main` until every submitted job calls `done.count_down()`.

**Limits of this example:** A job that lets an exception escape its thread will cause `std::terminate`. A job that never finishes can block shutdown. Calling `submit()` while the pool is being destroyed is unsafe. A production thread pool would need an explicit shutdown policy, a way to report task errors, and rules for concurrent callers. The constructor also rejects a worker count of zero, which would otherwise leave queued jobs unprocessed.

You have now practiced many important parts of C++23, from `std::println` and RAII to concepts, ranges, coroutines, and `std::expected`.
