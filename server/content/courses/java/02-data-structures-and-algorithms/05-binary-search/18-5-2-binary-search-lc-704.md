---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-search-5-2-binary-search-lc-704",
  "slug": "5-2-binary-search-lc-704",
  "title": "5.2 Binary Search — LC 704",
  "order": 18,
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
## 5.2 Binary Search — LC 704

**Difficulty:** Easy

[Practice on LeetCode](https://leetcode.com/problems/binary-search/)

### Problem statement

Given a sorted array of distinct integers and a target, return the index of the target. Return `-1` if it does not exist.

### Example

```text
Input: nums = [-1,0,3,5,9,12], target = 9
Output: 4
```

### Brute-force approach

Traverse the entire array and compare every element with the target.

- Time complexity — O(n)
- Space complexity — O(1)

### Optimal approach

1. Initialize two pointers, `left` and `right`.
2. Calculate the middle index.
3. Compare the middle element with the target.
4. Eliminate the half that cannot contain the target.
5. Repeat until the target is found or the search space becomes empty.

### Java solution

```java
class Solution {
    public int search(int[] nums, int target) {

        // Initialize search boundaries
        int left = 0;
        int right = nums.length - 1;

        while (left <= right) {

            // Calculate middle index
            int mid = left + (right - left) / 2;

            // Target found
            if (nums[mid] == target) {
                return mid;
            }

            // Target exists in the right half, if present
            else if (nums[mid] < target) {
                left = mid + 1;
            }

            // Target exists in the left half, if present
            else {
                right = mid - 1;
            }
        }

        // Target does not exist
        return -1;
    }
}
```

### Code explanation

| Code | Purpose |
|---|---|
| `left = 0` | Starting index |
| `right = nums.length - 1` | Ending index |
| `left <= right` | Continue while candidates remain |
| `nums[mid] == target` | Target found |
| `left = mid + 1` | Eliminate left half and midpoint |
| `right = mid - 1` | Eliminate right half and midpoint |
| `return -1` | Target absent |

### Complexity

- Time complexity — O(log n)
- Space complexity — O(1)
