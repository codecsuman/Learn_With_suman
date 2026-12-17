---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-matrix-transpose-matrix-lc-867-c6f3f4ad82",
  "slug": "transpose-matrix-lc-867",
  "title": "Transpose Matrix — LC 867",
  "order": 3,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 867,
  "sourceStartLine": 16540,
  "sourceEndLine": 16556,
  "sourceHeading": "Transpose Matrix — LC 867"
}
---
### 21.3 Transpose Matrix — LC 867


```java
public int[][] transpose(int[][] matrix) {

    int[][] ans =
        new int[matrix[0].length][matrix.length];

    for (int i = 0; i < matrix.length; i++) {

        for (int j = 0; j < matrix[0].length; j++) {

            ans[j][i] = matrix[i][j];
        }
    }

    return ans;
}
```

Time: O(mn).
