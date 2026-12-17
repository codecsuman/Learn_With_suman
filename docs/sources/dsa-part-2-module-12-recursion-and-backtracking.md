# MODULE 12 — Recursion and Backtracking

## 12.1 Recursion

Recursion is a technique where a method calls itself to solve a smaller version of the same problem.

Every recursive solution requires:

1. Base case
2. Recursive case
3. Progress towards termination

---

## 12.2 Factorial Using Recursion

\[
n!=n\times(n-1)!
\]

```java
static long factorial(int n) {

    if (n < 0 || n > 20) {
        throw new IllegalArgumentException();
    }

    if (n <= 1) {
        return 1;
    }

    return n * factorial(n - 1);
}
```

### Dry run

```text
factorial(5)
= 5 × factorial(4)
= 5 × 4 × factorial(3)
= 5 × 4 × 3 × factorial(2)
= 5 × 4 × 3 × 2 × 1
= 120
```

Time O(n), recursion space O(n).

---

## 12.3 Fibonacci Using Recursion

```java
static int fibonacci(int n) {

    if (n <= 1) {
        return n;
    }

    return fibonacci(n - 1)
         + fibonacci(n - 2);
}
```

```mermaid
flowchart TD
    A["fib(4)"] --> B["fib(3)"]
    A --> C["fib(2)"]
    B --> D["fib(2)"]
    B --> E["fib(1)"]
    C --> F["fib(1)"]
    C --> G["fib(0)"]
    D --> H["fib(1)"]
    D --> I["fib(0)"]
```

Notice that `fib(2)` is calculated repeatedly.

This introduces the need for Dynamic Programming.

- Time — O(2ⁿ) upper bound
- Space — O(n)

---

## 12.4 Reverse Array Using Recursion

```java
static void reverse(int[] arr, int left, int right) {

    if (left >= right) {
        return;
    }

    int temp = arr[left];

    arr[left] = arr[right];

    arr[right] = temp;

    reverse(arr, left + 1, right - 1);
}
```

Call:

```java
reverse(arr, 0, arr.length - 1);
```

Time O(n), space O(n).

---

## 12.5 Backtracking

Backtracking explores possible solutions by making a choice, exploring its consequences and undoing the choice.

### General template

```java
void backtrack() {

    if (/* solution completed */) {

        // Save answer
        return;
    }

    for (/* each available choice */) {

        // Make choice

        backtrack();

        // Undo choice
    }
}
```

### Important pattern

**Choose → Explore → Undo**

---

## 12.6 Subsequences

For each element, there are two choices.

- Include the current element.
- Exclude the current element.

For `[1,2,3]`:

```text
[]
[1]
[2]
[3]
[1,2]
[1,3]
[2,3]
[1,2,3]
```

An array of length `n` has \(2^n\) index-based subsequences.

---

## 12.7 Subsets — LC 78

```java
import java.util.*;

class Solution {

    public List<List<Integer>> subsets(int[] nums) {

        List<List<Integer>> result = new ArrayList<>();

        backtrack(nums, 0, new ArrayList<>(), result);

        return result;
    }

    private void backtrack(
        int[] nums,
        int start,
        List<Integer> current,
        List<List<Integer>> result
    ) {

        // Save independent copy
        result.add(new ArrayList<>(current));

        for (int i = start; i < nums.length; i++) {

            // Choose
            current.add(nums[i]);

            // Explore
            backtrack(nums, i + 1, current, result);

            // Undo
            current.remove(current.size() - 1);
        }
    }
}
```

### Why create a new ArrayList?

```java
result.add(new ArrayList<>(current));
```

The current list changes continuously during backtracking. Creating a copy preserves each completed subset.

Time O(n × 2ⁿ), auxiliary space O(n), excluding output.

---

## 12.8 Permutations — LC 46

Every possible ordering of the elements must be generated.

```text
Input: [1,2,3]
```

```text
[1,2,3]
[1,3,2]
[2,1,3]
[2,3,1]
[3,1,2]
[3,2,1]
```

### Java solution

```java
class Solution {

    public List<List<Integer>> permute(int[] nums) {

        List<List<Integer>> result = new ArrayList<>();

        boolean[] used = new boolean[nums.length];

        solve(nums, used, new ArrayList<>(), result);

        return result;
    }

    private void solve(
        int[] nums,
        boolean[] used,
        List<Integer> current,
        List<List<Integer>> result
    ) {

        if (current.size() == nums.length) {

            result.add(new ArrayList<>(current));

            return;
        }

        for (int i = 0; i < nums.length; i++) {

            if (used[i]) {
                continue;
            }

            used[i] = true;

            current.add(nums[i]);

            solve(nums, used, current, result);

            current.remove(current.size() - 1);

            used[i] = false;
        }
    }
}
```

Time O(n × n!), auxiliary space O(n).

---

## 12.9 Recursion and Backtracking Problems

| Problem | Core logic |
|---|---|
| LC 90 — Subsets II | Sort and skip duplicate choices at the same depth |
| LC 47 — Permutations II | Sort, use visited array and duplicate rule |
| LC 39 — Combination Sum | Reuse current candidate |
| LC 40 — Combination Sum II | Move to next index and skip duplicates |
| LC 22 — Generate Parentheses | Track opening and closing counts |
| LC 17 — Phone Letter Combinations | Map digits to letters and explore |
| LC 131 — Palindrome Partitioning | Choose only palindrome substrings |
| LC 79 — Word Search | DFS with temporary visited marking |
| Rat in a Maze | Explore valid directions and restore visited cells |
| LC 51 — N-Queens | Track occupied columns and diagonals |
| LC 37 — Sudoku Solver | Try valid digits and undo incorrect choices |
| LC 140 — Word Break II | Dictionary matching, recursion and memoization |

### Important differences

| Problem | Next recursive index |
|---|---|
| Subsets | `i + 1` |
| Combination Sum | `i` |
| Combination Sum II | `i + 1` |
| Permutations | Explore all unused indices |

### Duplicate skipping

```java
if (i > start && nums[i] == nums[i - 1]) {
    continue;
}
```

Use this pattern after sorting for problems such as Subsets II and Combination Sum II.
