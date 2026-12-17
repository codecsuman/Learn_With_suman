---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-matrix-21-3-transpose-matrix-lc-867",
  "slug": "21-3-transpose-matrix-lc-867",
  "title": "21.3 Transpose Matrix — LC 867",
  "order": 14,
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
## 21.3 Transpose Matrix — LC 867

Convert rows into columns.

```java
public int[][] transpose(int[][] matrix) {

    int rows = matrix.length;

    int cols = matrix[0].length;

    int[][] result = new int[cols][rows];

    for (int i = 0; i < rows; i++) {

        for (int j = 0; j < cols; j++) {

            result[j][i] = matrix[i][j];
        }
    }

    return result;
}
```
