---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-advanced-data-structures-23-4-sparse-table",
  "slug": "23-4-sparse-table",
  "title": "23.4 Sparse Table",
  "order": 16,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Advanced Data Structures",
  "difficulty": "advanced"
}
---
## 23.4 Sparse Table

A Sparse Table efficiently answers static range queries.

Common operations include:

- Range minimum
- Range maximum
- Range GCD

### Construction

```java
table[i][0] = arr[i];
```

For larger segments:

```java
table[i][j] = Math.min(

    table[i][j - 1],

    table[i + (1 << (j - 1))][j - 1]
);
```

### Range minimum query

```java
int length = right - left + 1;

int k = 31 - Integer.numberOfLeadingZeros(length);

int answer = Math.min(

    table[left][k],

    table[right - (1 << k) + 1][k]
);
```

### Complexity

- Preprocessing — O(n log n)
- Minimum query — O(1)
- Space — O(n log n)

Overlapping-block O(1) queries work for idempotent operations such as minimum and maximum. Ordinary sums require a different combination strategy.
