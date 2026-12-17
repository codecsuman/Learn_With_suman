---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-prefix-sum-9-2-running-sum-of-1d-array-lc-1480",
  "slug": "9-2-running-sum-of-1d-array-lc-1480",
  "title": "9.2 Running Sum of 1D Array — LC 1480",
  "order": 13,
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
## 9.2 Running Sum of 1D Array — LC 1480

```java
class Solution {

    public int[] runningSum(int[] nums) {

        for (int i = 1; i < nums.length; i++) {

            nums[i] += nums[i - 1];
        }

        return nums;
    }
}
```

```text
Input:  [1,2,3,4]
Output: [1,3,6,10]
```

Time O(n), auxiliary space O(1). This implementation modifies the input.
