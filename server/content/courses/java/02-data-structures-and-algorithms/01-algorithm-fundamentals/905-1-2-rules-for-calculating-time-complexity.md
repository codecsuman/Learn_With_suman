---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-algorithm-fundamentals-1-2-rules-for-calculating-time-complexity",
  "slug": "1-2-rules-for-calculating-time-complexity",
  "title": "1.2 Rules for calculating time complexity",
  "order": 905,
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
