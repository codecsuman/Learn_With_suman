---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-search-trees-floor-and-ceil-in-bst-461734ccfe",
  "slug": "floor-and-ceil-in-bst",
  "title": "Floor and ceil in BST",
  "order": 8,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 13381,
  "sourceEndLine": 13408,
  "sourceHeading": "Floor and Ceil in BST"
}
---
### 14.8 Floor and Ceil in BST

Floor is the largest value less than or equal to x.

Ceil is the smallest value greater than or equal to x.
static Integer floor(TreeNode root, int x) {

    Integer ans = null;


```java
    while (root != null) {

        if (root.val == x) return x;

        if (root.val < x) {

            ans = root.val;
            root = root.right;

        } else {

            root = root.left;
        }
    }

    return ans;
}
```

For ceil, record the current value when it is greater than x and move left; otherwise move right.

Time: O(h).
