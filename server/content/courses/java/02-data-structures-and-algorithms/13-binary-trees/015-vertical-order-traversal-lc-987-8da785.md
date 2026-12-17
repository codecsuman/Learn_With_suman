---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-trees-vertical-order-traversal-lc-987-8da785dbbe",
  "slug": "vertical-order-traversal-lc-987",
  "title": "Vertical Order Traversal — LC 987",
  "order": 15,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 987,
  "sourceStartLine": 13071,
  "sourceEndLine": 13096,
  "sourceHeading": "Vertical Order Traversal — LC 987"
}
---
### 13.15 Vertical Order Traversal — LC 987


### This problem requires sorting by:


### 1. Column.


### 2. Row.


### 3. Node value when column and row both match.

record Cell(int col, int row, int value) {}

void collect(TreeNode root, int col, int row,

```java
             List<Cell> cells) {

    if (root == null) return;

    cells.add(new Cell(col, row, root.val));

    collect(root.left, col - 1, row + 1, cells);
    collect(root.right, col + 1, row + 1, cells);
}
```


### Sort the collected nodes:


```java
cells.sort(
    Comparator.comparingInt(Cell::col)
              .thenComparingInt(Cell::row)
              .thenComparingInt(Cell::value)
);
```

Group consecutive records with equal columns.

Time: O(n log n). Space: O(n).
