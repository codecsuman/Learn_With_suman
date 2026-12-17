# MODULE 22 — Trie

## 22.1 Introduction

A Trie is a tree-based data structure used to store strings and efficiently search prefixes.

### Applications

- Autocomplete
- Dictionary search
- Spell checking
- Prefix matching
- Word search
- Binary XOR optimization

Consider the words:

```text
cat
car
care
dog
```

```mermaid
flowchart TD
    R["Root"] --> C["c"]
    R --> D["d"]
    C --> A["a"]
    A --> T["t ✓"]
    A --> B["r ✓"]
    B --> E["e ✓"]
    D --> O["o"]
    O --> G["g ✓"]
```

A check mark represents the end of a complete word.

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

---

## 22.3 Trie Practice Problems

| Problem | Approach |
|---|---|
| LC 720 — Longest Word in Dictionary | Ensure every prefix is a complete word and handle lexicographic ties |
| LC 211 — Add and Search Words | Trie with DFS for wildcard `.` |
| LC 421 — Maximum XOR | Binary trie, prefer opposite bits |
| LC 212 — Word Search II | Trie combined with grid backtracking |

### Binary Trie

Instead of storing 26 alphabet characters, store two possible children.

```java
class BinaryNode {

    BinaryNode[] children = new BinaryNode[2];
}
```

Extract the current bit:

```java
int bit = (num >>> i) & 1;
```

To maximize XOR, prefer:

```java
int opposite = 1 - bit;
```
