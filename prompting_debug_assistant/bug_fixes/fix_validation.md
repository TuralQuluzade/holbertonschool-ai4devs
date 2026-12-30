# Fix Validation Report (`fix_validation.md`)

All 5 fixed files in `bug_fixes/` were executed and verified locally.

## Bug 1 – bug1_fixed.py
- **Command**: `python3 bug_fixes/bug1_fixed.py`
- **Input**: `my_numbers = [1, 2, 3, 4, 5, 6, 7, 8]`
- **Expected Output**: `46` and `56` (two lines)
- **Actual Output**: `46` and `56` (no `TypeError`)
- **Manual Tweaks**: None.
- **Status**: PASS — Fix works as expected.

## Bug 2 – bug2_fixed.js
- **Command**: `node bug_fixes/bug2_fixed.js`
- **Input**: `required = [1, 2, 3, 4, 5, 6, 7, 8]`
- **Expected Output**: `[ 2, 4, 6, 8 ]` and `[ 1, 2, 3, 4, 5, 6, 7, 8 ]`
- **Actual Output**: `[ 2, 4, 6, 8 ]` and `[ 1, 2, 3, 4, 5, 6, 7, 8 ]`
- **Manual Tweaks**: None.
- **Status**: PASS — Fix works as expected.

## Bug 3 – bug3_fixed.c
- **Command**: `gcc bug_fixes/bug3_fixed.c -o /tmp/bug3 && /tmp/bug3`
- **Input**: `numbers = {10, 20, 30, 40, 50}`
- **Expected Output**: `Sum: 150` and `Done calculating.`
- **Actual Output**: `Sum: 150` and `Done calculating.`
- **Manual Tweaks**: None.
- **Status**: PASS — Compiles cleanly and works as expected.

## Bug 4 – bug4_fixed.js
- **Command**: `node bug_fixes/bug4_fixed.js`
- **Input**: `countAndDevide(5, 3)`
- **Expected Output**: `15` and `5`
- **Actual Output**: `15` and `5`
- **Manual Tweaks**: Added `divisor = 1` default and zero-division check.
- **Status**: PASS — Fix works as expected.

## Bug 5 – bug5_fixed.py
- **Command**: `python3 bug_fixes/bug5_fixed.py`
- **Input**: `numbers = [10, 20, 30], empty_count = 0`
- **Expected Output**: `Ratio: 0`
- **Actual Output**: `Ratio: 0` (no `ZeroDivisionError`)
- **Manual Tweaks**: None.
- **Status**: PASS — Fix works as expected.