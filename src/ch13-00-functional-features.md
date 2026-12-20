# Functional Features: Lambdas, Ranges, and Coroutines

C++23 makes functional-style data pipelines both expressive and fast—compiling down to the same tight loops you would write by hand:

- **Lambdas** (including C++23 `static` lambdas, recursive lambdas via deducing `this`, and `std::move_only_function`)
- **Ranges and C++23 Views** (`zip`, `enumerate`, `chunk`, `slide`, `stride`, `cartesian_product`, `join_with`, `std::ranges::fold_left`, and `std::ranges::to`)
- **Lazy Coroutine Generators** with C++23's `std::generator<T>`
