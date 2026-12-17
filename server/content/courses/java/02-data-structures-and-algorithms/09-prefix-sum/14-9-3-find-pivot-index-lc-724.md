---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-prefix-sum-9-3-find-pivot-index-lc-724",
  "slug": "9-3-find-pivot-index-lc-724",
  "title": "9.3 Find Pivot Index — LC 724",
  "order": 14,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Prefix Sum",
  "difficulty": "beginner"
}
---
## 9.3 Find Pivot Index — LC 724

A pivot index is a position where the left-side sum equals the right-side sum.

```java
class Solution {

    public int pivotIndex(int[] nums) {

        long total = 0;
        long leftSum = 0;

        for (int num : nums) {
            total += num;
        }

        for (int i = 0; i < nums.length; i++) {

            long rightSum =
                total - leftSum - nums[i];

            if (leftSum == rightSum) {
                return i;
            }

            leftSum += nums[i];
        }

        return -1;
    }
}
```

```text
Input: [1,7,3,6,5,6]
Output: 3
```

Time O(n), space O(1).
