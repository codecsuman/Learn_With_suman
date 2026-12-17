---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-maximum-subarray-lc-53-c92eb24f49",
  "slug": "maximum-subarray-lc-53",
  "title": "Maximum Subarray — LC 53",
  "order": 13,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "Medium",
  "leetcode": 53,
  "difficulty": "medium",
  "sourceStartLine": 5441,
  "sourceEndLine": 5473,
  "sourceHeading": "Maximum Subarray — LC 53"
}
---
### 2.13 Maximum Subarray — LC 53

Kadane&#x27;s Algorithm
Find the maximum sum of a nonempty contiguous subarray.

```java
public int maxSubArray(int[] nums) {

    int currentSum = nums[0];
    int maxSum = nums[0];

    for (int i = 1; i < nums.length; i++) {

        // Start a new subarray or extend existing one
        currentSum = Math.max(
            nums[i],
            currentSum + nums[i]
        );

        // Update global maximum
        maxSum = Math.max(maxSum, currentSum);
    }

    return maxSum;
}
```


### Dry run

Input: [-2,1,-3,4,-1,2,1,-5,4]
Kadane&#x27;s algorithm dry run
-21-34-121-54
Current value4
Current sum4
Best sum4
max(4, -2 + (4)) = 4PreviousNext
Maximum sum: 6, from [4,-1,2,1].

Time: O(n). Space: O(1).
