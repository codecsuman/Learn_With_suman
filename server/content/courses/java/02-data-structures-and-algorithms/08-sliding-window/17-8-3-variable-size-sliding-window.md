---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-sliding-window-8-3-variable-size-sliding-window",
  "slug": "8-3-variable-size-sliding-window",
  "title": "8.3 Variable-Size Sliding Window",
  "order": 17,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Sliding Window",
  "difficulty": "beginner"
}
---
## 8.3 Variable-Size Sliding Window

The size of the window increases or decreases depending on a condition.

We generally maintain two pointers.

- `left` represents the beginning.
- `right` represents the ending.

### General template

```java
int left = 0;
int answer = 0;

for (int right = 0; right < nums.length; right++) {

    // Add nums[right] to the window

    while (/* window is invalid */) {

        // Remove nums[left] from the window
        left++;
    }

    answer = Math.max(answer, right - left + 1);
}
```

For minimum-length problems, we usually shrink while the window remains valid and calculate the answer before removing elements.
