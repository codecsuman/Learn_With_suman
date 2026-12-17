---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-algorithm-fundament-time-complexity-735b7d92db",
  "slug": "time-complexity",
  "title": "Time complexity",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 4900,
  "sourceEndLine": 4998,
  "sourceHeading": "Time Complexity"
}
---
### 1.1 Time Complexity

Time complexity describes how the number of operations performed by an algorithm grows as the input size increases.

It does not describe the exact execution time in seconds.
O(1) — Constant time

```java
int[] arr = {10, 20, 30, 40};

System.out.println(arr[2]);
```

Only one element is accessed directly, regardless of array length.
O(n) — Linear time

```java
for (int i = 0; i < n; i++) {

    System.out.println(i);
}
```

For an input size of n, the loop executes n times.
O(n²) — Quadratic time

```java
for (int i = 0; i < n; i++) {

    for (int j = 0; j < n; j++) {

        System.out.println(i + " " + j);
    }
}
```


### Total iterations:


```text
\[
n \times n = n^2
\]
```

O(log n) — Logarithmic time

```java
while (n > 0) {

    n = n / 2;
}
```


### For n = 16:


### 16 → 8 → 4 → 2 → 1 → 0

The input size is repeatedly reduced by half.

Binary search uses this principle.
O(n log n) — Linearithmic time

```java
for (int i = 0; i < n; i++) {

    for (int j = n; j > 0; j /= 2) {

        System.out.println(i + " " + j);
    }
}
```

The outer loop performs n iterations, and the inner loop performs approximately log n iterations.

Merge sort and average-case quick sort have this complexity.
O(2ⁿ) — Exponential time
Frequently seen in unoptimized recursive algorithms, such as generating all subsets.
O(n!) — Factorial time
Frequently seen when enumerating all possible permutations.
Complexity growth comparison
How algorithm complexity grows
Input size (n)20
O(1)

1
O(log n)

4
O(n)

20
O(n log n)

86
O(n²)

400
Illustrative operation counts with logarithmically scaled bars, not exact execution times.
Complexity order

```text
\[
O(1) < O(\log n) < O(n) < O(n\log n)
\]
```


```text
\[
< O(n^2) < O(2^n) < O(n!)
\]
```

Important rules

### Ignore constant factors:


```text
\[
O(5n)=O(n)
\]
```


### Keep the dominant term:


```text
\[
O(n^2+5n+10)=O(n^2)
\]
```


### For independent consecutive loops:

for (int i = 0; i &lt; n; i++) { }

for (int j = 0; j &lt; m; j++) { }
Complexity: O(n + m).


### For nested independent loops:


```java
for (int i = 0; i < n; i++) {

    for (int j = 0; j < m; j++) { }
}
```

Complexity: O(n × m).
