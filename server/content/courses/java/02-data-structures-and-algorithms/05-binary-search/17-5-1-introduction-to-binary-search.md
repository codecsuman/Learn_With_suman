---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-search-5-1-introduction-to-binary-search",
  "slug": "5-1-introduction-to-binary-search",
  "title": "5.1 Introduction to Binary Search",
  "order": 17,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Binary Search",
  "difficulty": "beginner"
}
---
## 5.1 Introduction to Binary Search

Binary Search is a searching algorithm that repeatedly divides the search space into two halves until the required element or answer is found.

It is particularly useful when working with sorted arrays or problems that have a monotonic condition.

### Linear Search vs Binary Search

| Feature | Linear Search | Binary Search |
|---|---|---|
| Approach | Checks elements individually | Divides search space in half |
| Sorted array required | No | Yes, for standard array search |
| Best case | O(1) | O(1) |
| Average case | O(n) | O(log n) |
| Worst case | O(n) | O(log n) |
| Iterative space complexity | O(1) | O(1) |

### Example

```java
int[] nums = {2, 4, 6, 8, 10, 12, 14};
int target = 12;
```

Initially,

```java
left = 0;
right = 6;
mid = 3;
```

| Iteration | Left | Right | Mid | nums[mid] | Action |
|---|---:|---:|---:|---:|---|
| 1 | 0 | 6 | 3 | 8 | Search right half |
| 2 | 4 | 6 | 5 | 12 | Target found |

**Output:** `5`

### Important midpoint formula

```java
int mid = left + (right - left) / 2;
```

This formula prevents integer overflow for non-negative array indices that could occur with `(left + right) / 2`.
