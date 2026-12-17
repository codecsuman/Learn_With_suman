---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-algorithm-fundamentals-1-1-time-complexity",
  "slug": "1-1-time-complexity",
  "title": "1.1 Time Complexity",
  "order": 904,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Algorithm Fundamentals",
  "difficulty": "beginner"
}
---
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
