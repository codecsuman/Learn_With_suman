---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-trees-top-view-bottom-view-and-boundary-traversal-bf2610ee01",
  "slug": "top-view-bottom-view-and-boundary-traversal",
  "title": "Top view, bottom view and boundary traversal",
  "order": 14,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 13022,
  "sourceEndLine": 13070,
  "sourceHeading": "Top View, Bottom View and Boundary Traversal"
}
---
### 13.14 Top View, Bottom View and Boundary Traversal

Horizontal distance
Assign root a column of zero. Every left child decreases the column by one; every right child increases it by one.
Top view: [4,2,1,3,6]. Bottom view: [4,2,5,3,6].
Top view and bottom view template
record Entry(TreeNode node, int col) {}


```java
static List<Integer> view(TreeNode root, boolean top) {

    List<Integer> result = new ArrayList<>();

    if (root == null) return result;

    TreeMap<Integer, Integer> map = new TreeMap<>();

    Queue<Entry> q = new ArrayDeque<>();

    q.offer(new Entry(root, 0));

    while (!q.isEmpty()) {

        Entry e = q.poll();

        if (top)
            map.putIfAbsent(e.col(), e.node().val);
        else
            map.put(e.col(), e.node().val);

        if (e.node().left != null)
            q.offer(new Entry(e.node().left, e.col() - 1));

        if (e.node().right != null)
            q.offer(new Entry(e.node().right, e.col() + 1));
    }

    return new ArrayList<>(map.values());
}
```

For bottom view, ties at the same depth are resolved by the later BFS visit in this implementation.

Time: O(n log c), where c is the number of columns. Space: O(n).
Boundary traversal

### Collect:


### 1. Root once.


### 2. Left boundary from top to bottom, excluding leaves.


### 3. All leaves left to right.


### 4. Right boundary from bottom to top, excluding leaves.

Be careful not to duplicate a root that is also a leaf.

Time: O(n). Auxiliary space: O(h), excluding output.
