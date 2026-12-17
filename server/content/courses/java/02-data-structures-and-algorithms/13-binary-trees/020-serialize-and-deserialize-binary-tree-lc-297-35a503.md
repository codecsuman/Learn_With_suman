---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-trees-serialize-and-deserialize-binary-tree-lc-297-35a5032faa",
  "slug": "serialize-and-deserialize-binary-tree-lc-297",
  "title": "Serialize and Deserialize Binary Tree — LC 297",
  "order": 20,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 297,
  "sourceStartLine": 13196,
  "sourceEndLine": 13249,
  "sourceHeading": "Serialize and Deserialize Binary Tree — LC 297"
}
---
### 13.20 Serialize and Deserialize Binary Tree — LC 297

Use preorder with explicit null markers to preserve the entire tree structure.

```java
class Codec {

    public String serialize(TreeNode root) {

        StringBuilder sb = new StringBuilder();

        encode(root, sb);

        return sb.toString();
    }

    void encode(TreeNode node, StringBuilder sb) {

        if (node == null) {

            sb.append("#,");

            return;
        }

        sb.append(node.val).append(',');

        encode(node.left, sb);
        encode(node.right, sb);
    }

    public TreeNode deserialize(String data) {

        Queue<String> q =
            new ArrayDeque<>(Arrays.asList(data.split(",")));

        return decode(q);
    }

    TreeNode decode(Queue<String> q) {

        String token = q.remove();

        if (token.equals("#")) return null;

        TreeNode root =
            new TreeNode(Integer.parseInt(token));

        root.left = decode(q);
        root.right = decode(q);

        return root;
    }
}
```


### Serialization example:

1,2,#,#,3,#,#,
Time: O(n) under bounded-size integer values. Space: O(n), including serialized data and parsing.
