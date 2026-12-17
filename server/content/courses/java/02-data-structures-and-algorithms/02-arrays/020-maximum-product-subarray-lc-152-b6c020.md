---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-maximum-product-subarray-lc-152-b6c0207d72",
  "slug": "maximum-product-subarray-lc-152",
  "title": "Maximum Product Subarray — LC 152",
  "order": 20,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "Medium",
  "leetcode": 152,
  "difficulty": "medium",
  "sourceStartLine": 5704,
  "sourceEndLine": 5735,
  "sourceHeading": "Maximum Product Subarray — LC 152"
}
---
### 2.20 Maximum Product Subarray — LC 152

A negative number can turn a minimum negative product into a maximum positive product.

Track both maximum and minimum products ending at the current index.

```java
public int maxProduct(int[] nums) {

    int max = nums[0];
    int min = nums[0];
    int ans = nums[0];

    for (int i = 1; i < nums.length; i++) {

        int n = nums[i];

        if (n < 0) {

            int temp = max;
            max = min;
            min = temp;
        }

        max = Math.max(n, max * n);
        min = Math.min(n, min * n);

        ans = Math.max(ans, max);
    }

    return ans;
}
```

For [-2,3,-4], the maximum product is 24.

Time: O(n). Space: O(1), under the problem&#x27;s integer constraints.
