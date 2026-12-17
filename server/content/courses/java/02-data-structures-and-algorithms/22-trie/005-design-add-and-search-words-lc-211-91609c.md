---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-trie-design-add-and-search-words-lc-211-91609cd6c5",
  "slug": "design-add-and-search-words-lc-211",
  "title": "Design Add and Search Words — LC 211",
  "order": 5,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 211,
  "sourceStartLine": 16922,
  "sourceEndLine": 16947,
  "sourceHeading": "Design Add and Search Words — LC 211"
}
---
### 22.5 Design Add and Search Words — LC 211

Use a trie where . matches any single character.

```java
boolean search(Node node, String word, int i) {

    if (node == null) return false;

    if (i == word.length()) return node.end;

    char c = word.charAt(i);

    if (c == '.') {

        for (Node child : node.children) {

            if (child != null &&
                search(child, word, i+1))

                return true;
        }

        return false;
    }

    return search(node.children[c-'a'], word, i+1);
}
```

Without wildcards: O(L). With many wildcards, search can branch exponentially, bounded by the number of trie nodes traversed.
