---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-matrix-21-1-matrix-traversal",
  "slug": "21-1-matrix-traversal",
  "title": "21.1 Matrix Traversal",
  "order": 12,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Matrix",
  "difficulty": "beginner"
}
---
## 21.1 Matrix Traversal

```java
int[][] matrix = {

    {1, 2, 3},

    {4, 5, 6},

    {7, 8, 9}
};
```

### Row-wise traversal

```java
for (int i = 0; i < matrix.length; i++) {

    for (int j = 0; j < matrix[i].length; j++) {

        System.out.print(matrix[i][j] + " ");
    }
}
```

### Column-wise traversal

```java
for (int j = 0; j < matrix[0].length; j++) {

    for (int i = 0; i < matrix.length; i++) {

        System.out.print(matrix[i][j] + " ");
    }
}
```

Time O(rows × columns).
