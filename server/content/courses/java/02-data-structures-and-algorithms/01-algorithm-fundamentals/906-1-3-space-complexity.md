---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-algorithm-fundamentals-1-3-space-complexity",
  "slug": "1-3-space-complexity",
  "title": "1.3 Space Complexity",
  "order": 906,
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
