---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-sliding-window-variable-size-sliding-window-97233ba161",
  "slug": "variable-size-sliding-window",
  "title": "Variable-size sliding window",
  "order": 2,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 9004,
  "sourceEndLine": 9029,
  "sourceHeading": "Variable-Size Sliding Window"
}
---
### 8.2 Variable-Size Sliding Window

The window expands and shrinks depending on a condition.
General template

```java
int left = 0;

for (int right = 0; right < nums.length; right++) {

    // Add nums[right] to current window

    while (/* window violates condition */) {

        // Remove nums[left] from current window

        left++;
    }

    // Update answer
}
```

Key formula

```java
int windowLength = right - left + 1;
```

Maximum vs minimum window

| Problem type | Window behavior |
| --- | --- |
| Longest valid window | Shrink while invalid, then update longest |
| Shortest satisfying window | Update shortest and shrink while still satisfying the condition |
| Fixed window | Remove outgoing element once size exceeds k |

Although there is a nested while loop, the left and right pointers normally move forward at most n times each. That is why these algorithms often run in O(n).
