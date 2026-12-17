---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-2-find-second-largest-element",
  "slug": "2-find-second-largest-element",
  "title": "2. Find Second-Largest Element",
  "order": 30,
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
## 2. Find Second-Largest Element

### Problem

Find the second-largest distinct element.

```text
Input: [10, 20, 20, 5, 8]
Output: 10
```

### Optimal approach

Maintain two variables representing the largest and second-largest distinct values.

```java
public static Integer secondLargest(int[] arr) {

    Integer largest = null;
    Integer second = null;

    for (int num : arr) {

        if (largest == null || num > largest) {

            // Previous largest becomes second largest
            second = largest;

            largest = num;

        } else if (num < largest &&
                  (second == null || num > second)) {

            second = num;
        }
    }

    return second;
}
```

### Dry run

| Number | Largest | Second largest |
|---:|---:|---:|
| 10 | 10 | null |
| 20 | 20 | 10 |
| 20 | 20 | 10 |
| 5 | 20 | 10 |
| 8 | 20 | 10 |

**Time:** O(n)

**Space:** O(1)

Returns `null` if there are fewer than two distinct values.
