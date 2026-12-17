---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-matrix-matrix-traversal-0dd7af5903",
  "slug": "matrix-traversal",
  "title": "Matrix traversal",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 16495,
  "sourceEndLine": 16512,
  "sourceHeading": "Matrix Traversal"
}
---
### 21.1 Matrix Traversal

Row-wise

```java
for (int i = 0; i < matrix.length; i++) {

    for (int j = 0; j < matrix[i].length; j++) {

        System.out.println(matrix[i][j]);
    }
}
```

Column-wise for rectangular matrices

```java
for (int j = 0; j < matrix[0].length; j++) {

    for (int i = 0; i < matrix.length; i++) {

        System.out.println(matrix[i][j]);
    }
}
```

Time: O(rows × columns).
