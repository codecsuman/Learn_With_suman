---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-search-5-5-first-and-last-occurrence-lc-34",
  "slug": "5-5-first-and-last-occurrence-lc-34",
  "title": "5.5 First and Last Occurrence — LC 34",
  "order": 21,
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
## 5.5 First and Last Occurrence — LC 34

**Difficulty:** Medium

[Practice on LeetCode](https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/)

### Problem statement

Find the starting and ending positions of a target in a sorted array.

```text
Input: nums = [5,7,7,8,8,10], target = 8
Output: [3,4]
```

### Approach

Perform Binary Search twice.

- First search finds the leftmost occurrence.
- Second search finds the rightmost occurrence.

### Java solution

```java
class Solution {

    public int[] searchRange(int[] nums, int target) {

        int first = findPosition(nums, target, true);
        int last = findPosition(nums, target, false);

        return new int[]{first, last};
    }

    private int findPosition(int[] nums,
                             int target,
                             boolean findFirst) {

        int left = 0;
        int right = nums.length - 1;
        int answer = -1;

        while (left <= right) {

            int mid = left + (right - left) / 2;

            if (nums[mid] == target) {

                // Store current occurrence
                answer = mid;

                if (findFirst) {
                    right = mid - 1;
                } else {
                    left = mid + 1;
                }

            } else if (nums[mid] < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }

        return answer;
    }
}
```

### Important concept

After finding the target, continue searching in the required direction because another occurrence might exist.

### Complexity

- Time — O(log n)
- Space — O(1)
