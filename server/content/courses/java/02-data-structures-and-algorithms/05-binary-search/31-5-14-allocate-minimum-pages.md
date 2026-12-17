---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-search-5-14-allocate-minimum-pages",
  "slug": "5-14-allocate-minimum-pages",
  "title": "5.14 Allocate Minimum Pages",
  "order": 31,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Binary Search",
  "difficulty": "intermediate"
}
---
## 5.14 Allocate Minimum Pages

**Difficulty:** Medium

### Problem statement

Given an array representing the number of pages in books and `m` students, allocate books so that

- Every student receives at least one book.
- Every book is allocated exactly once.
- Books are allocated contiguously.
- The maximum pages assigned to any student are minimized.

### Example

```text
Input: pages = [12,34,67,90]
Students = 2

Output: 113
```

### Possible allocations

| Student 1 | Student 2 | Maximum pages |
|---|---|---:|
| 12 | 34 + 67 + 90 | 191 |
| 12 + 34 | 67 + 90 | 157 |
| 12 + 34 + 67 | 90 | 113 |

### Java solution

```java
class Solution {

    public long findPages(int[] pages, int students) {

        if (students <= 0 || students > pages.length) {
            return -1;
        }

        long left = 0;
        long right = 0;

        for (int page : pages) {

            left = Math.max(left, page);
            right += page;
        }

        while (left < right) {

            long mid = left + (right - left) / 2;

            if (canAllocate(pages, students, mid)) {
                right = mid;
            } else {
                left = mid + 1;
            }
        }

        return left;
    }

    private boolean canAllocate(int[] pages,
                                int students,
                                long limit) {

        int count = 1;
        long currentPages = 0;

        for (int page : pages) {

            if (currentPages + page > limit) {

                count++;
                currentPages = 0;
            }

            currentPages += page;
        }

        return count <= students;
    }
}
```

### Why use `count <= students`?

If an allocation requires fewer students, we can split existing groups into additional non-empty groups without increasing the maximum page count, assuming non-negative page counts.

### Complexity

- Time — O(n log S)
- Space — O(1)
