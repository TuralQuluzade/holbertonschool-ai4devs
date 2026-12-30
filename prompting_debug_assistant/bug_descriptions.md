## Bug 1 – bug1.py
**Intended Behavior**: Filter even numbers from a list, select the third even number, and combine or add it with 4.
**Issue Type**: Misuse of data types / Runtime exception (`TypeError`).
**Notes**: Attempting to concatenate a string (`"4"`) with an integer (`calculated_number`) causes a `TypeError` at runtime.

## Bug 2 – bug2.js
**Intended Behavior**: Filter even numbers from an array and push them into the `even` array.
**Issue Type**: Off-by-one error and misuse of data types (logical error).
**Notes**: The loop uses `<=` instead of `<`, and the condition checks `required % 2` on the entire array instead of `required[i] % 2`.

## Bug 3 – bug3.c
**Intended Behavior**: Calculate and print the sum of an array of 5 integers.
**Issue Type**: Syntax error.
**Notes**: Missing semicolon `;` at the end of `sum += numbers[i]`, preventing the code from compiling.

## Bug 4 – bug4.js
**Intended Behavior**: Create an array of numbers from 0 to `num`, sum them using `reduce`, and divide the total by a divisor.
**Issue Type**: Logical error and runtime/math logic error (division by zero).
**Notes**: Missing `return` inside the `reduce` callback causes `totalAmount` to become `undefined`, and dividing by `0` results in `NaN` (instead of a valid quotient or throwing an explicit error).

## Bug 5 – bug5.py
**Intended Behavior**: Calculate the ratio of the sum of a list to a given count.
**Issue Type**: Runtime exception (`ZeroDivisionError`).
**Notes**: Dividing `total` by `count` when `count` is `0` raises a `ZeroDivisionError` at runtime.
