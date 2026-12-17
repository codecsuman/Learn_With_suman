---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-20-maximum-product-subarray-lc-152",
  "slug": "20-maximum-product-subarray-lc-152",
  "title": "20. Maximum Product Subarray — LC 152",
  "order": 48,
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
## 20. Maximum Product Subarray — LC 152

[Practice on LeetCode](https://leetcode.com/problems/maximum-product-subarray/)

```text
Input: [2,3,-2,4]
Output: 6
```

### Approach

Track both maximum and minimum products because multiplying a negative number by another negative number produces a positive number.

```java
public int maxProduct(int[] nums) {

    int maxProduct = nums[0];
    int minProduct = nums[0];
    int answer = nums[0];

    for (int i = 1; i < nums.length; i++) {

        int num = nums[i];

        if (num < 0) {

            int temp = maxProduct;
            maxProduct = minProduct;
            minProduct = temp;
        }

        maxProduct = Math.max(num, maxProduct * num);

        minProduct = Math.min(num, minProduct * num);

        answer = Math.max(answer, maxProduct);
    }

    return answer;
}
```

The code assumes intermediate products fit in `int`.

**Time:** O(n)

**Space:** O(1)
