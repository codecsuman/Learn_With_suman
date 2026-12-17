---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-two-pointers-7-6-squares-of-a-sorted-array-lc-977",
  "slug": "7-6-squares-of-a-sorted-array-lc-977",
  "title": "7.6 Squares of a Sorted Array — LC 977",
  "order": 19,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Two Pointers",
  "difficulty": "beginner"
}
---
## 7.6 Squares of a Sorted Array — LC 977

**Difficulty:** Easy

[Practice on LeetCode](https://leetcode.com/problems/squares-of-a-sorted-array/)

### Problem statement

Return the squares of all elements in non-decreasing order.

```text
Input: [-4,-1,0,3,10]
Output: [0,1,9,16,100]
```

### Key observation

The largest square must come from one of the two ends of a sorted array.

### Java solution

```java
class Solution {

    public int[] sortedSquares(int[] nums) {

        int n = nums.length;

        int[] result = new int[n];

        int left = 0;
        int right = n - 1;

        int index = n - 1;

        while (left <= right) {

            int leftSquare = nums[left] * nums[left];

            int rightSquare = nums[right] * nums[right];

            if (leftSquare > rightSquare) {

                result[index] = leftSquare;

                left++;

            } else {

                result[index] = rightSquare;

                right--;
            }

            index--;
        }

        return result;
    }
}
```

### Dry run

| Left square | Right square | Selected | Result |
|---:|---:|---:|---|
| 16 | 100 | 100 | [_,_,_,_,100] |
| 16 | 9 | 16 | [_,_,_,16,100] |
| 1 | 9 | 9 | [_,_,9,16,100] |
| 1 | 0 | 1 | [_,1,9,16,100] |
| 0 | 0 | 0 | [0,1,9,16,100] |

### Complexity

- Time — O(n)
- Auxiliary space — O(1)
- Output space — O(n)
