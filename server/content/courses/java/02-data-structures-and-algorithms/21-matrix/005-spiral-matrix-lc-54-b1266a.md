---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-matrix-spiral-matrix-lc-54-b1266af9da",
  "slug": "spiral-matrix-lc-54",
  "title": "Spiral Matrix — LC 54",
  "order": 5,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 54,
  "sourceStartLine": 16599,
  "sourceEndLine": 16640,
  "sourceHeading": "Spiral Matrix — LC 54"
}
---
### 21.5 Spiral Matrix — LC 54

Maintain four boundaries and shrink the unvisited rectangle.

```java
public List<Integer> spiralOrder(int[][] a) {

    List<Integer> ans = new ArrayList<>();

    int top = 0, bottom = a.length-1;

    int left = 0, right = a[0].length-1;

    while (top <= bottom && left <= right) {

        for (int j = left; j <= right; j++)
            ans.add(a[top][j]);

        top++;

        for (int i = top; i <= bottom; i++)
            ans.add(a[i][right]);

        right--;

        if (top <= bottom) {

            for (int j = right; j >= left; j--)
                ans.add(a[bottom][j]);

            bottom--;
        }

        if (left <= right) {

            for (int i = bottom; i >= top; i--)
                ans.add(a[i][left]);

            left++;
        }
    }

    return ans;
}
```

Time: O(mn). Space: O(1), excluding output.
