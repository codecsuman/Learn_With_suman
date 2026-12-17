---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-22-find-the-duplicate-number-lc-287",
  "slug": "22-find-the-duplicate-number-lc-287",
  "title": "22. Find the Duplicate Number — LC 287",
  "order": 50,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Medium",
  "difficulty": "medium"
}
---
## 22. Find the Duplicate Number — LC 287

[Practice on LeetCode](https://leetcode.com/problems/find-the-duplicate-number/)

```text
Input: [1,3,4,2,2]
Output: 2
```

### Approach — Floyd's Cycle Detection

The array contains `n + 1` numbers in the range `1` to `n`, with one repeated value.

Treat each array value as the next index to visit.

```java
public int findDuplicate(int[] nums) {

    int slow = nums[0];
    int fast = nums[0];

    // Find a meeting point inside the cycle
    do {

        slow = nums[slow];

        fast = nums[nums[fast]];

    } while (slow != fast);

    // Find the cycle entrance
    slow = nums[0];

    while (slow != fast) {

        slow = nums[slow];
        fast = nums[fast];
    }

    return slow;
}
```

The duplicate value creates the cycle entrance reachable from index zero.

**Time:** O(n)

**Space:** O(1)

The input array remains unchanged.
