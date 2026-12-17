---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-two-pointers-7-4-two-sum-ii-lc-167",
  "slug": "7-4-two-sum-ii-lc-167",
  "title": "7.4 Two Sum II — LC 167",
  "order": 17,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Two Pointers",
  "difficulty": "intermediate"
}
---
## 7.4 Two Sum II — LC 167

**Difficulty:** Medium

[Practice on LeetCode](https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/)

### Problem statement

Find two numbers in a sorted array whose sum equals the target. Return their one-based indices.

```text
Input: numbers = [2,7,11,15]
target = 9

Output: [1,2]
```

### Approach

- If the sum is smaller than the target, increase the left pointer.
- If the sum is greater than the target, decrease the right pointer.
- If equal, return both indices.

### Java solution

```java
class Solution {

    public int[] twoSum(int[] numbers, int target) {

        int left = 0;
        int right = numbers.length - 1;

        while (left < right) {

            long sum = (long) numbers[left]
                       + numbers[right];

            if (sum == target) {

                // Convert to one-based indices
                return new int[]{
                    left + 1, right + 1
                };

            } else if (sum < target) {

                left++;

            } else {

                right--;
            }
        }

        return new int[]{-1, -1};
    }
}
```

### Dry run

| Left value | Right value | Sum | Action |
|---:|---:|---:|---|
| 2 | 15 | 17 | right-- |
| 2 | 11 | 13 | right-- |
| 2 | 7 | 9 | Found |

### Two Sum vs Two Sum II

| Feature | Two Sum | Two Sum II |
|---|---|---|
| LeetCode | 1 | 167 |
| Input | Unsorted allowed | Sorted |
| Technique | HashMap | Two Pointers |
| Time | O(n) | O(n) |
| Space | O(n) | O(1) |
| Indexing | Zero-based | One-based |
