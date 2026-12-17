---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-trie-22-1-introduction",
  "slug": "22-1-introduction",
  "title": "22.1 Introduction",
  "order": 10,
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
