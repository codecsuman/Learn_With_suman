---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-trie-22-2-trie-implementation-lc-208",
  "slug": "22-2-trie-implementation-lc-208",
  "title": "22.2 Trie Implementation — LC 208",
  "order": 11,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Trie",
  "difficulty": "beginner"
}
---
## 22.2 Trie Implementation — LC 208

```java
class Trie {

    private static class Node {

        Node[] children = new Node[26];

        boolean isEnd;
    }

    private final Node root;

    public Trie() {

        root = new Node();
    }

    // Insert a word
    public void insert(String word) {

        Node current = root;

        for (char ch : word.toCharArray()) {

            int index = ch - 'a';

            if (current.children[index] == null) {

                current.children[index] = new Node();
            }

            current = current.children[index];
        }

        current.isEnd = true;
    }

    // Search complete word
    public boolean search(String word) {

        Node node = findNode(word);

        return node != null && node.isEnd;
    }

    // Search prefix
    public boolean startsWith(String prefix) {

        return findNode(prefix) != null;
    }

    private Node findNode(String text) {

        Node current = root;

        for (char ch : text.toCharArray()) {

            int index = ch - 'a';

            if (current.children[index] == null) {

                return null;
            }

            current = current.children[index];
        }

        return current;
    }

    // Delete word while retaining shared prefixes
    public boolean delete(String word) {

        Node node = findNode(word);

        if (node == null || !node.isEnd) {

            return false;
        }

        node.isEnd = false;

        return true;
    }
}
```

This implementation supports lowercase English letters. Deletion removes the word logically while retaining allocated nodes.

### Example

```java
Trie trie = new Trie();

trie.insert("apple");

System.out.println(trie.search("apple"));

System.out.println(trie.search("app"));

System.out.println(trie.startsWith("app"));

trie.insert("app");

System.out.println(trie.search("app"));
```

Output:

```text
true
false
true
true
```

### Complexity

| Operation | Time |
|---|---|
| Insert | O(L) |
| Search | O(L) |
| Prefix search | O(L) |
| Logical deletion | O(L) |

`L` represents the length of the word or prefix.
