---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-prefix-sum-9-7-product-of-array-except-self-lc-238",
  "slug": "9-7-product-of-array-except-self-lc-238",
  "title": "9.7 Product of Array Except Self — LC 238",
  "order": 18,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Prefix Sum",
  "difficulty": "intermediate"
}
---
## 9.7 Product of Array Except Self — LC 238

Calculate the product of all elements except the current element without division.

```java
class Solution {

    public int[] productExceptSelf(int[] nums) {

        int n = nums.length;

        int[] result = new int[n];

        int prefix = 1;

        // Left products
        for (int i = 0; i < n; i++) {

            result[i] = prefix;

            prefix *= nums[i];
        }

        int suffix = 1;

        // Right products
        for (int i = n - 1; i >= 0; i--) {

            result[i] *= suffix;

            suffix *= nums[i];
        }

        return result;
    }
}
```

```text
Input:  [1,2,3,4]
Output: [24,12,8,6]
```

Time O(n), auxiliary space O(1), excluding the output.
