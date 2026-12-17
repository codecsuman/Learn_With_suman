---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-matrix-21-4-rotate-image-lc-48",
  "slug": "21-4-rotate-image-lc-48",
  "title": "21.4 Rotate Image — LC 48",
  "order": 15,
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
## 21.4 Rotate Image — LC 48

Rotate a square matrix 90 degrees clockwise.

### Approach

1. Transpose the matrix.
2. Reverse every row.

```java
public void rotate(int[][] matrix) {

    int n = matrix.length;

    // Transpose
    for (int i = 0; i < n; i++) {

        for (int j = i + 1; j < n; j++) {

            int temp = matrix[i][j];

            matrix[i][j] = matrix[j][i];

            matrix[j][i] = temp;
        }
    }

    // Reverse each row
    for (int[] row : matrix) {

        int left = 0;

        int right = n - 1;

        while (left < right) {

            int temp = row[left];

            row[left] = row[right];

            row[right] = temp;

            left++;
            right--;
        }
    }
}
```

Time O(n²), space O(1).
