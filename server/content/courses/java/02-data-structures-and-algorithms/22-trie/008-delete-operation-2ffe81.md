---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-trie-delete-operation-2ffe81f7ef",
  "slug": "delete-operation",
  "title": "Delete Operation",
  "order": 8,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 16858,
  "sourceEndLine": 16894,
  "sourceHeading": "Delete Operation"
}
---
### 22.2 Delete Operation

Deleting a word must not destroy another word sharing its prefix.

For example, deleting &quot;app&quot; must not remove &quot;apple&quot;.


### The following member methods can be added to the Trie implementation:


```java
public void delete(String word) {

    erase(root, word, 0);
}

private boolean erase(Node node, String word, int i) {

    if (node == null) return false;

    if (i == word.length()) {

        node.end = false;

    } else {

        int index = word.charAt(i) - 'a';

        if (erase(node.children[index], word, i+1))

            node.children[index] = null;
    }

    if (node.end) return false;

    for (Node child : node.children)

        if (child != null) return false;

    return true;
}
```

Time: O(L) for a fixed alphabet.
