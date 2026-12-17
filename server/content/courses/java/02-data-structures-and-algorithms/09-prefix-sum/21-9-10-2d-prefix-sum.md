---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-prefix-sum-9-10-2d-prefix-sum",
  "slug": "9-10-2d-prefix-sum",
  "title": "9.10 2D Prefix Sum",
  "order": 21,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Prefix Sum",
  "difficulty": "intermediate"
}
---
## 9.10 2D Prefix Sum

Used to calculate rectangular sums in a matrix.

### Construction

```java
int rows = matrix.length;
int cols = matrix[0].length;

long[][] prefix = new long[rows + 1][cols + 1];

for (int i = 1; i <= rows; i++) {

    for (int j = 1; j <= cols; j++) {

        prefix[i][j] =
            matrix[i - 1][j - 1]
            + prefix[i - 1][j]
            + prefix[i][j - 1]
            - prefix[i - 1][j - 1];
    }
}
```

### Rectangle query

For zero-based inclusive coordinates `(r1,c1)` to `(r2,c2)`:

```java
long sum =
    prefix[r2 + 1][c2 + 1]
    - prefix[r1][c2 + 1]
    - prefix[r2 + 1][c1]
    + prefix[r1][c1];
```

Construction O(rows × columns), query O(1).

**Additional practice:** LC 304 — Range Sum Query 2D Immutable.
