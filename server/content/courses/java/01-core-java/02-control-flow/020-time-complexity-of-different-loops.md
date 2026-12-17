---
{
  "schemaVersion": 1,
  "id": "java-core-java-control-flow-time-complexity-of-different-loops",
  "slug": "time-complexity-of-different-loops",
  "title": "20. Time Complexity of Different Loops",
  "order": 20,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Control Flow"
  ],
  "role": "lesson",
  "topicGroup": "Control Flow",
  "difficulty": "intermediate"
}
---
## 20. Time Complexity of Different Loops

This section is particularly important for DSA and placement interviews.

### 20.1 Constant Time — O(1)

```java
for (int i = 0; i < 10; i++) {

    System.out.println(i);
}
```

The loop always executes 10 times, independent of input size.

### 20.2 Linear Time — O(n)

```java
for (int i = 0; i < n; i++) {

    System.out.println(i);
}
```

| n | Iterations |
|---|---|
| 5 | 5 |
| 10 | 10 |
| 100 | 100 |
| 1000 | 1000 |

### 20.3 Logarithmic Time — O(log n)

```java
for (long i = 1; i <= n; i *= 2) {

    System.out.println(i);
}
```

For an `int n = 16`, the output is

```text
1
2
4
8
16
```

The value doubles after every iteration.

This concept is used in binary search.

### 20.4 Quadratic Time — O(n²)

```java
for (int i = 0; i < n; i++) {

    for (int j = 0; j < n; j++) {

        System.out.println(i + " " + j);
    }
}
```

Total executions

\[
n \times n = n^2
\]

| n | Inner Body Executions |
|---|---|
| 5 | 25 |
| 10 | 100 |
| 100 | 10,000 |
| 1000 | 1,000,000 |

### 20.5 Cubic Time — O(n³)

```java
for (int i = 0; i < n; i++) {

    for (int j = 0; j < n; j++) {

        for (int k = 0; k < n; k++) {

            System.out.println(i + " " + j + " " + k);
        }
    }
}
```

Total executions

\[
n \times n \times n = n^3
\]

### 20.6 Linearithmic Time — O(n log n)

```java
for (int i = 0; i < n; i++) {

    for (long j = 1; j <= n; j *= 2) {

        System.out.println(j);
    }
}
```

- Outer loop executes n times.
- Inner loop executes approximately log₂ n times.

Total complexity

\[
O(n\log n)
\]

### 20.7 Two Separate Loops

```java
for (int i = 0; i < n; i++) {
    System.out.println(i);
}

for (int j = 0; j < n; j++) {
    System.out.println(j);
}
```

Total operations

\[
O(n)+O(n)=O(2n)=O(n)
\]

#### Complexity Cheat Sheet

| Loop Structure | Complexity |
|---|---|
| Fixed 10 iterations | O(1) |
| `i++` up to n | O(n) |
| `i += 2` up to n | O(n) |
| `i *= 2` up to n | O(log n) |
| `i /= 2` until zero | O(log n) |
| Two sequential linear loops | O(n) |
| Two nested linear loops | O(n²) |
| Three nested linear loops | O(n³) |
| Outer n, inner m | O(n × m) |
| Outer n, inner log n | O(n log n) |
| Inner loop runs up to i | O(n²) |
| Loop up to √n | O(√n) |

These estimates assume constant work per iteration and no arithmetic overflow affecting termination.

**Important:** Nested loops do not always have O(n²) complexity. You must calculate how many times the inner body actually executes.
