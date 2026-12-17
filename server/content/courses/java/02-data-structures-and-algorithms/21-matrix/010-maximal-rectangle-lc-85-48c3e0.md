---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-matrix-maximal-rectangle-lc-85-48c3e0ad13",
  "slug": "maximal-rectangle-lc-85",
  "title": "Maximal Rectangle — LC 85",
  "order": 10,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 85,
  "sourceStartLine": 16764,
  "sourceEndLine": 16791,
  "sourceHeading": "Maximal Rectangle — LC 85"
}
---
### 21.10 Maximal Rectangle — LC 85

Convert every binary matrix row into a histogram by accumulating consecutive ones.

```java
public int maximalRectangle(char[][] matrix) {

    int[] heights = new int[matrix[0].length];

    int max = 0;

    for (char[] row : matrix) {

        for (int j = 0; j < row.length; j++) {

            heights[j] = row[j] == '1'
                ? heights[j] + 1
                : 0;
        }

        max = Math.max(
            max,
            largestRectangleArea(heights)
        );
    }

    return max;
}
```

Reuse Largest Rectangle in Histogram from Module 11.

Time: O(mn). Space: O(n).
