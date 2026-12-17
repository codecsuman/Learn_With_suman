---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-search-trees-14-1-introduction",
  "slug": "14-1-introduction",
  "title": "14.1 Introduction",
  "order": 13,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Binary Search Trees",
  "difficulty": "beginner"
}
---
## 14.1 Introduction

A Binary Search Tree follows an ordering rule.

For a BST with unique values:

- Left subtree values are smaller than the root.
- Right subtree values are greater than the root.
- Every subtree follows the same rule.

```mermaid
flowchart TD
    A["8"] --> B["3"]
    A --> C["10"]
    B --> D["1"]
    B --> E["6"]
    C --> F["14"]
    E --> G["4"]
    E --> H["7"]
```

Inorder traversal produces sorted values.

```text
1 3 4 6 7 8 10 14
```
