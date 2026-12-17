---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-trie-22-3-trie-practice-problems",
  "slug": "22-3-trie-practice-problems",
  "title": "22.3 Trie Practice Problems",
  "order": 12,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Trie",
  "difficulty": "intermediate"
}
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
