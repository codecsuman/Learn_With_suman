---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-strings-3-1-introduction-to-strings",
  "slug": "3-1-introduction-to-strings",
  "title": "3.1 Introduction to Strings",
  "order": 19,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Strings",
  "difficulty": "beginner"
}
---
## 3.1 Introduction to Strings

A Java `String` represents an immutable sequence of characters encoded using UTF-16 code units.

```java
String name = "Java";
```

### Important String methods

| Method | Purpose |
|---|---|
| `length()` | Find length in UTF-16 code units |
| `charAt(i)` | Access a character unit |
| `substring()` | Extract part of a string |
| `equals()` | Compare content |
| `equalsIgnoreCase()` | Compare ignoring case |
| `contains()` | Check substring existence |
| `indexOf()` | Find position |
| `toCharArray()` | Convert to character array |
| `toLowerCase()` | Convert to lowercase |
| `toUpperCase()` | Convert to uppercase |
| `trim()` | Remove leading and trailing basic whitespace |
| `split()` | Split using a regular expression |
| `replace()` | Replace characters or sequences |

### Important string problem-solving techniques

- Two pointers
- Frequency arrays
- HashMap
- Sliding window
- StringBuilder
- Expand around center
- Prefix matching
- Rolling hash
- KMP
- Z algorithm

The following solutions follow their respective LeetCode character constraints. General Unicode processing can require code-point-aware logic.
