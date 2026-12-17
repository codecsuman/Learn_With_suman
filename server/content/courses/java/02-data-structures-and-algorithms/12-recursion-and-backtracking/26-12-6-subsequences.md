---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-recursion-and-backtracking-12-6-subsequences",
  "slug": "12-6-subsequences",
  "title": "12.6 Subsequences",
  "order": 26,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Recursion and Backtracking",
  "difficulty": "beginner"
}
---
## 12.6 Subsequences

For each element, there are two choices.

- Include the current element.
- Exclude the current element.

For `[1,2,3]`:

```text
[]
[1]
[2]
[3]
[1,2]
[1,3]
[2,3]
[1,2,3]
```

An array of length `n` has \(2^n\) index-based subsequences.
