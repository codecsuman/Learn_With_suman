---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-graphs-flood-fill-lc-733-7fbca6ad7e",
  "slug": "flood-fill-lc-733",
  "title": "Flood Fill — LC 733",
  "order": 8,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 733,
  "sourceStartLine": 14255,
  "sourceEndLine": 14282,
  "sourceHeading": "Flood Fill — LC 733"
}
---
### 17.6 Flood Fill — LC 733

Use DFS or BFS starting from the source cell. Visit neighbors only when they have the original color.
public int[][] floodFill(int[][] image, int sr, int sc,

```java
                         int color) {

    int old = image[sr][sc];

    if (old != color)
        fill(image, sr, sc, old, color);

    return image;
}

void fill(int[][] a, int r, int c, int old, int color) {

    if (r < 0 || c < 0 || r >= a.length ||
        c >= a[0].length || a[r][c] != old)

        return;

    a[r][c] = color;

    fill(a, r + 1, c, old, color);
    fill(a, r - 1, c, old, color);
    fill(a, r, c + 1, old, color);
    fill(a, r, c - 1, old, color);
}
```

Time: O(rows × columns). Space: O(rows × columns) worst case.
