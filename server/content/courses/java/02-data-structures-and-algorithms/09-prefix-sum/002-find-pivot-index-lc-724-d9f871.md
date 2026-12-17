---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-prefix-sum-find-pivot-index-lc-724-d9f8710621",
  "slug": "find-pivot-index-lc-724",
  "title": "Find Pivot Index — LC 724",
  "order": 2,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 724,
  "sourceStartLine": 9564,
  "sourceEndLine": 9597,
  "sourceHeading": "Find Pivot Index — LC 724"
}
---
### 9.2 Find Pivot Index — LC 724

Find an index where the sum of elements on the left equals the sum on the right.

```java
public int pivotIndex(int[] nums) {

    long total = 0;

    for (int num : nums) {

        total += num;
    }

    long leftSum = 0;

    for (int i = 0; i < nums.length; i++) {

        long rightSum = total - leftSum - nums[i];

        if (leftSum == rightSum) {

            return i;
        }

        leftSum += nums[i];
    }

    return -1;
}
```

Input: [1,7,3,6,5,6].

At index 3, left sum = 1+7+3 = 11, right sum = 5+6 = 11.

Answer: 3.

Time: O(n). Space: O(1).
