---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-algorithm-fundament-space-complexity-6927bc72e8",
  "slug": "space-complexity",
  "title": "Space complexity",
  "order": 2,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 4999,
  "sourceEndLine": 5041,
  "sourceHeading": "Space Complexity"
}
---
### 1.2 Space Complexity

Space complexity describes how memory requirements grow with input size.

Auxiliary space is the additional memory required by the algorithm, excluding the input storage.
Constant auxiliary space

```java
static int sum(int[] arr) {

    int total = 0;

    for (int num : arr) {

        total += num;
    }

    return total;
}
```

Only a few variables are used regardless of array size.

Auxiliary space: O(1).
Linear auxiliary space

```java
int[] copy = new int[n];

for (int i = 0; i < n; i++) {

    copy[i] = arr[i];
}
```

Auxiliary space: O(n).
Recursive space complexity

```java
static int factorial(int n) {

    if (n <= 1) {
        return 1;
    }

    return n * factorial(n - 1);
}
```

For valid nonnegative inputs, the recursion creates O(n) active stack frames.

Time: O(n).

Auxiliary space: O(n).

Recursion stack memory must be included.
