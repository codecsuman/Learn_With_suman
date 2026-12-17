---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-prefix-sum-running-sum-of-1d-array-lc-1480-f5726de430",
  "slug": "running-sum-of-1d-array-lc-1480",
  "title": "Running Sum of 1D Array — LC 1480",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 1480,
  "sourceStartLine": 9548,
  "sourceEndLine": 9563,
  "sourceHeading": "Running Sum of 1D Array — LC 1480"
}
---
### 9.1 Running Sum of 1D Array — LC 1480

Calculate the sum of elements from the beginning to each index.

```java
public int[] runningSum(int[] nums) {

    for (int i = 1; i < nums.length; i++) {

        nums[i] += nums[i - 1];
    }

    return nums;
}
```

Input: [1,2,3,4].

Output: [1,3,6,10].

Time: O(n). Space: O(1). Modifies the original array.
