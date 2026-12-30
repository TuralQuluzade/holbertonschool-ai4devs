# Structured Bug Reports

## Bug Report – bug1.py
- **Summary**: Runtime `TypeError` when concatenating strings with an integer.
- **Root Cause**: Using `+` between string literals (`"4"`, `"5"`) and integer `calculated_number` (`6`).
- **Resolution**: *(AI suggestion)* Converted `calculated_number` using `str(calculated_number)` so string concatenation works. *(Manual edits)* None.
- **Lesson Learned**: Always verify data types before using `+` in Python.

## Bug Report – bug2.js
- **Summary**: Off-by-one loop error and empty `even` array result.
- **Root Cause**: Loop condition `i <= required.length` read past the array boundary (`undefined`), and `required % 2 === 0` checked the entire array instead of `required[i]`.
- **Resolution**: *(AI suggestion)* Updated the loop to `i < required.length` and the condition to `required[i] % 2 === 0`. *(Manual edits)* None.
- **Lesson Learned**: Use `< length` for zero-indexed loops and access elements by index `[i]`.

## Bug Report – bug3.c
- **Summary**: Compilation syntax error preventing the program from building.
- **Root Cause**: Missing terminating semicolon `;` at the end of `sum += numbers[i]` inside the `for` loop.
- **Resolution**: *(AI suggestion)* Added the missing semicolon: `sum += numbers[i];`. *(Manual edits)* None.
- **Lesson Learned**: Read compiler syntax messages carefully—small punctuation omissions break C builds.

## Bug Report – bug4.js
- **Summary**: `reduce()` returned `undefined` and division by zero produced `NaN`.
- **Root Cause**: Missing `return` inside the `reduce` callback `{ acc + curr }`, plus hardcoding `/ 0`.
- **Resolution**: *(AI suggestion)* Added `return acc + curr;` inside `reduce` and replaced hardcoded `0` with a `divisor` parameter. *(Manual edits)* Added default `divisor = 1` and a zero-division guard (`if (divisor === 0) throw new Error(...)`).
- **Lesson Learned**: Always include `return` in block-body arrow functions and validate divisors before dividing.

## Bug Report – bug5.py
- **Summary**: Runtime `ZeroDivisionError` when dividing by zero count.
- **Root Cause**: `calculate_ratio` divided `total` by `count` without checking if `count == 0` (and checked `total < 0` before validating its type).
- **Resolution**: *(AI suggestion)* Added a guard clause `if count == 0: return 0` and moved `isinstance(total, (int, float))` before the comparison. *(Manual edits)* None.
- **Lesson Learned**: Guard against zero divisors and validate input types before numeric operations.
