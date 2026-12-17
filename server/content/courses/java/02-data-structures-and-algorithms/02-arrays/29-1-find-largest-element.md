---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-1-find-largest-element",
  "slug": "1-find-largest-element",
  "title": "1. Find Largest Element",
  "order": 29,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Easy",
  "difficulty": "easy"
}
---
## 1. Find Largest Element

### Problem

Find the maximum element in an array.

```text
Input: [3, 7, 2, 9, 5]
Output: 9
```

### Brute force

Sort the array and return the last element.

Time complexity is O(n log n) with an appropriate comparison sort.

### Optimal approach

Maintain a variable containing the largest value encountered so far.

```java
public static int largest(int[] arr) {

    // Assume the first element is largest
    int max = arr[0];

    for (int i = 1; i < arr.length; i++) {

        // Update when a larger value is found
        if (arr[i] > max) {
            max = arr[i];
        }
    }

    return max;
}
```

### Dry run

| i | Current element | Maximum |
|---:|---:|---:|
| 0 | 3 | 3 |
| 1 | 7 | 7 |
| 2 | 2 | 7 |
| 3 | 9 | 9 |
| 4 | 5 | 9 |

**Time:** O(n)

**Space:** O(1)

**Edge case:** The input must be nonempty. Initializing `max` to the first element also handles arrays containing only negative numbers.
