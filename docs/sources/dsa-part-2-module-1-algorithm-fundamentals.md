# PART 2 — Data Structures and Algorithms (DSA) in Java

This part covers DSA fundamentals, problem-solving techniques, Java implementations, dry runs, complexity analysis and interview preparation for off-campus placements, service-based MNCs and product-based companies.

Every coding problem should be studied using the following structure.

1. Problem statement
2. Input and expected output
3. Understanding the problem
4. Brute-force approach
5. Better approach, where applicable
6. Optimal approach
7. Java code with comments
8. Step-by-step explanation
9. Dry run
10. Time and space complexity
11. Edge cases
12. Interview follow-up questions

---

# Module 1 — Algorithm Fundamentals

## 1.1 Time Complexity

### What is time complexity?

Time complexity describes how the amount of work performed by an algorithm grows as the input size increases.

We generally represent input size using `n`.

For example, consider an array containing five elements.

```java
int[] arr = {10, 20, 30, 40, 50};
```

Here, `n = 5`.

### Types of time complexity

| Complexity | Name | Example |
|---|---|---|
| O(1) | Constant | Accessing an array element |
| O(log n) | Logarithmic | Binary search |
| O(n) | Linear | Linear search |
| O(n log n) | Linearithmic | Merge sort |
| O(n²) | Quadratic | Bubble sort |
| O(n³) | Cubic | Three nested loops |
| O(2ⁿ) | Exponential | Generating subset choices |
| O(n!) | Factorial | Generating permutation choices |

### A. O(1) — Constant time

The number of operations remains bounded independently of input size.

```java
public static int getFirst(int[] arr) {
    return arr[0];
}
```

Whether the array contains 10 elements or 1,000,000 elements, accessing the first element takes constant time.

**Time complexity:** O(1)

**Auxiliary space:** O(1)

### B. O(n) — Linear time

```java
public static void printArray(int[] arr) {

    for (int i = 0; i < arr.length; i++) {
        System.out.println(arr[i]);
    }
}
```

The loop visits every element once.

| Input size | Iterations |
|---:|---:|
| 5 | 5 |
| 10 | 10 |
| 100 | 100 |
| 1,000 | 1,000 |

**Time complexity:** O(n)

### C. O(n²) — Quadratic time

```java
public static void printPairs(int[] arr) {

    for (int i = 0; i < arr.length; i++) {

        for (int j = 0; j < arr.length; j++) {

            System.out.println(arr[i] + " " + arr[j]);
        }
    }
}
```

The outer loop executes `n` times, and the inner loop executes `n` times for each outer iteration.

Total iterations:

\[
n \times n = n^2
\]

| Input size | Iterations |
|---:|---:|
| 5 | 25 |
| 10 | 100 |
| 100 | 10,000 |
| 1,000 | 1,000,000 |

### D. O(log n) — Logarithmic time

```java
public static void divideNumber(int n) {

    while (n > 1) {

        System.out.println(n);

        n = n / 2;
    }
}
```

Dry run for `n = 16`.

| Iteration | Current n | After division |
|---:|---:|---:|
| 1 | 16 | 8 |
| 2 | 8 | 4 |
| 3 | 4 | 2 |
| 4 | 2 | 1 |

The input is divided by two during every iteration.

\[
\log_2 16 = 4
\]

**Time complexity:** O(log n)

### E. O(n log n)

```java
for (int i = 0; i < n; i++) {

    for (int j = n; j > 1; j /= 2) {

        System.out.println(j);
    }
}
```

- Outer loop executes `n` times.
- Inner loop executes approximately `log₂ n` times.

Total complexity is O(n log n).

### F. O(2ⁿ) — Exponential time

A recursive algorithm that makes two calls at each level for `n` levels creates an exponential recursion tree.

```java
public static void generate(int n) {

    if (n == 0) {
        return;
    }

    generate(n - 1);
    generate(n - 1);
}
```

**Time complexity:** O(2ⁿ)

**Auxiliary space:** O(n), because the maximum recursion depth is proportional to `n`.

### G. O(n!) — Factorial time

Algorithms that explore all permutations have factorial growth in the number of possible arrangements.

For three elements:

```text
123
132
213
231
312
321
```

Total permutations:

\[
3! = 3 \times 2 \times 1 = 6
\]

Materializing every permutation of length `n` takes Θ(n × n!) time.

---

## 1.2 Rules for calculating time complexity

### Rule 1 — Ignore constant factors

```java
for (int i = 0; i < n; i++) {
    System.out.println(i);
}

for (int i = 0; i < n; i++) {
    System.out.println(i);
}
```

Total iterations:

\[
n+n=2n
\]

Final complexity is O(n).

### Rule 2 — Keep the dominant term

\[
O(n^2+n+10)=O(n^2)
\]

### Rule 3 — Multiply dependent nested work correctly

```java
for (int i = 0; i < n; i++) {

    for (int j = 0; j < m; j++) {
        System.out.println(i + j);
    }
}
```

Complexity is O(n × m).

### Rule 4 — Add consecutive operations

```java
for (int i = 0; i < n; i++) {
    System.out.println(i);
}

for (int j = 0; j < m; j++) {
    System.out.println(j);
}
```

Complexity is O(n + m).

### Rule 5 — Understand triangular loops

```java
for (int i = 0; i < n; i++) {

    for (int j = 0; j <= i; j++) {
        System.out.println(j);
    }
}
```

Total iterations:

\[
1+2+3+\ldots+n=\frac{n(n+1)}{2}
\]

Complexity is Θ(n²).

---

## 1.3 Space Complexity

Space complexity describes how memory requirements grow with input size.

### Types of memory usage

- Input memory
- Auxiliary memory
- Output memory
- Recursion call stack
- Temporary data structures

### Example 1 — Constant auxiliary space

```java
public static int sum(int[] arr) {

    int sum = 0;

    for (int num : arr) {
        sum += num;
    }

    return sum;
}
```

Only a fixed number of variables are required.

**Auxiliary space:** O(1)

### Example 2 — Linear space

```java
public static int[] copyArray(int[] arr) {

    int[] copy = new int[arr.length];

    for (int i = 0; i < arr.length; i++) {
        copy[i] = arr[i];
    }

    return copy;
}
```

A new array of size `n` is created.

**Output space:** O(n)

**Auxiliary space excluding output:** O(1)

### Example 3 — Recursive space

```java
public static int factorial(int n) {

    if (n <= 1) {
        return 1;
    }

    return n * factorial(n - 1);
}
```

For `factorial(5)`, the call stack contains calls for 5, 4, 3, 2 and 1.

**Time complexity:** O(n)

**Auxiliary space:** O(n)

The example assumes a small nonnegative input whose factorial fits in an `int`.

---

## 1.4 Big O Notation

Big O represents an asymptotic upper bound on growth.

For example:

\[
T(n)=3n^2+5n+10
\]

The dominant term is `n²`.

Therefore:

\[
T(n)=O(n^2)
\]

Big O is commonly used to express worst-case complexity, although it can describe an upper bound on any case.

---

## 1.5 Omega Notation — Ω

Omega represents an asymptotic lower bound.

For example:

\[
T(n)=3n^2+5n+10
\]

Then:

\[
T(n)=\Omega(n^2)
\]

Omega is useful when describing the minimum growth guaranteed for a particular cost function.

---

## 1.6 Theta Notation — Θ

Theta represents a tight asymptotic bound.

An algorithm has a Θ(n) cost when its growth is bounded above and below by constant multiples of `n` for sufficiently large inputs.

```java
for (int i = 0; i < n; i++) {
    System.out.println(i);
}
```

The loop executes exactly `n` times.

Therefore, its iteration count is Θ(n).

### Big O vs Omega vs Theta

| Notation | Meaning |
|---|---|
| O | Upper bound |
| Ω | Lower bound |
| Θ | Tight bound |

**Important interview point:** Big O, Omega and Theta describe mathematical bounds. Best, average and worst cases describe input scenarios. These are separate concepts.

---

## 1.7 Best, Average and Worst-Case Complexity

Consider linear search.

```java
public static int linearSearch(int[] arr, int target) {

    for (int i = 0; i < arr.length; i++) {

        if (arr[i] == target) {
            return i;
        }
    }

    return -1;
}
```

Input:

```java
int[] arr = {10, 20, 30, 40, 50};
```

| Case | Target | Comparisons | Complexity |
|---|---:|---:|---|
| Best | 10 | 1 | Θ(1) |
| Typical middle example | 30 | 3 | Θ(n) for a middle position |
| Worst | 50 | 5 | Θ(n) |
| Missing element | 100 | 5 | Θ(n) |

If the target is present and equally likely to occur at any position, the expected number of comparisons is:

\[
\frac{n+1}{2}
\]

Average-case complexity is Θ(n) under that assumption.

---

## 1.8 Brute Force, Better and Optimal Approaches

Consider the Two Sum problem.

```text
Input: nums = [2, 7, 11, 15]
Target: 9

Output: [0, 1]
```

### Brute-force approach

Check every possible pair.

```java
public static int[] twoSum(int[] nums, int target) {

    for (int i = 0; i < nums.length; i++) {

        for (int j = i + 1; j < nums.length; j++) {

            if ((long) nums[i] + nums[j] == target) {
                return new int[]{i, j};
            }
        }
    }

    return new int[]{-1, -1};
}
```

- Time complexity — O(n²)
- Auxiliary space — O(1)

### Better approach

Sort elements along with their original indices and use two pointers.

- Time complexity — O(n log n)
- Auxiliary space — O(n) for index preservation

### Optimal expected-time approach

Use a HashMap to store previously visited numbers and their indices.

```java
import java.util.HashMap;

class Solution {

    public int[] twoSum(int[] nums, int target) {

        HashMap<Integer, Integer> map = new HashMap<>();

        for (int i = 0; i < nums.length; i++) {

            // Calculate the required second number
            int required = target - nums[i];

            // Check whether it already exists
            if (map.containsKey(required)) {

                return new int[]{map.get(required), i};
            }

            // Store the current number and its index
            map.put(nums[i], i);
        }

        return new int[]{-1, -1};
    }
}
```

This implementation assumes the standard LC 1 numeric constraints.

### Dry run

| i | Current value | Required | Map before checking | Result |
|---:|---:|---:|---|---|
| 0 | 2 | 7 | `{}` | Store 2 |
| 1 | 7 | 2 | `{2=0}` | Return `[0,1]` |

### Comparison

| Approach | Time | Auxiliary space |
|---|---|---|
| Brute force | O(n²) | O(1) |
| Sorting | O(n log n) | O(n) |
| HashMap | O(n) expected | O(n) |

---

## 1.9 Amortized Complexity

Amortized complexity measures the average cost per operation over a sequence of operations, including occasional expensive operations.

### Example — ArrayList insertion

```java
ArrayList<Integer> list = new ArrayList<>();

list.add(10);
list.add(20);
list.add(30);
list.add(40);
```

An `ArrayList` uses an internal array.

When there is enough capacity, adding an element at the end generally takes O(1).

When the internal array becomes full, the implementation may need to:

1. Allocate a larger array.
2. Copy existing elements.
3. Insert the new element.

An individual resize operation can take O(n).

With geometric capacity growth, performing `n` appends costs O(n) in total.

Therefore:

\[
\frac{O(n)}{n}=O(1)
\]

**Amortized append complexity:** O(1)

### Common Java data structure complexities

| Data structure | Operation | Complexity |
|---|---|---|
| Array | Index access | O(1) |
| Array | Search unsorted | O(n) |
| ArrayList | Get | O(1) |
| ArrayList | Append | O(1) amortized |
| ArrayList | Insert at beginning | O(n) |
| LinkedList | Access by index | O(n) |
| LinkedList | Add first | O(1) |
| HashMap | Get/put | O(1) expected |
| HashSet | Add/contains | O(1) expected |
| TreeMap | Get/put | O(log n) |
| TreeSet | Add/contains | O(log n) |
| PriorityQueue | Offer/poll | O(log n) |
| PriorityQueue | Peek | O(1) |
| ArrayDeque | Add/remove at ends | O(1) amortized |

### Module 1 interview questions

1. What is time complexity?
2. What is auxiliary space?
3. What is the difference between O, Ω and Θ?
4. Why do we ignore constant factors?
5. Why is binary search O(log n)?
6. Can nested loops execute in O(n)?
7. What is recursion stack space?
8. What is amortized complexity?
9. Why does ArrayList insertion sometimes take O(n)?
10. What is a time-space trade-off?
