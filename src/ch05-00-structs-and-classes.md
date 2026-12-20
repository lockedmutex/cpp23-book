# Using Structs and Classes to Structure Related Data

A `struct` or `class` lets you package related data and behavior into a single custom type. In C++, the **only** technical difference between `struct` and `class` is default visibility: members of a `struct` are `public` by default, while members of a `class` are `private` by default.

By convention, use `struct` for plain data aggregates where all members are public and independent, and use `class` when the type enforces invariants over private state.
