---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-10-two-sum-lc-1",
  "slug": "10-two-sum-lc-1",
  "title": "10. Two Sum — LC 1",
  "order": 38,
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
## 10. Two Sum — LC 1

[Practice on LeetCode](https://leetcode.com/problems/two-sum/)

```text
Input: [2, 7, 11, 15]
Target: 9
Output: [0, 1]
```

```java
public int[] twoSum(int[] nums, int target) {

    Map<Integer, Integer> map = new HashMap<>();

    for (int i = 0; i < nums.length; i++) {

        int complement = target - nums[i];

        if (map.containsKey(complement)) {

            return new int[]{map.get(complement), i};
        }

        map.put(nums[i], i);
    }

    return new int[]{-1, -1};
}
```

Checking the map before inserting the current number prevents using the same array position twice.

**Time:** O(n) expected

**Space:** O(n)
