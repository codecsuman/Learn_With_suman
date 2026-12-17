---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-trie-trie-implementation-lc-208-0a77034044",
  "slug": "trie-implementation-lc-208",
  "title": "Trie implementation — LC 208",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 208,
  "sourceStartLine": 16797,
  "sourceEndLine": 16857,
  "sourceHeading": "Trie Implementation — LC 208"
}
---
### 22.1 Trie Implementation — LC 208


```java
class Trie {

    static class Node {

        Node[] children = new Node[26];

        boolean end;
    }

    private final Node root = new Node();

    public void insert(String word) {

        Node current = root;

        for (int i = 0; i < word.length(); i++) {

            int index = word.charAt(i) - 'a';

            if (current.children[index] == null)

                current.children[index] = new Node();

            current = current.children[index];
        }

        current.end = true;
    }

    private Node find(String word) {

        Node current = root;

        for (int i = 0; i < word.length(); i++) {

            int index = word.charAt(i) - 'a';

            current = current.children[index];

            if (current == null) return null;
        }

        return current;
    }

    public boolean search(String word) {

        Node node = find(word);

        return node != null && node.end;
    }

    public boolean startsWith(String prefix) {

        return find(prefix) != null;
    }
}
```

All operations take O(L), where L is word length.

The code assumes lowercase English letters.
