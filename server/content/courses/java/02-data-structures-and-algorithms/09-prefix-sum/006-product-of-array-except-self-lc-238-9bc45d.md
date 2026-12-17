---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-prefix-sum-product-of-array-except-self-lc-238-9bc45da50c",
  "slug": "product-of-array-except-self-lc-238",
  "title": "Product of Array Except Self — LC 238",
  "order": 6,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 238,
  "sourceStartLine": 9694,
  "sourceEndLine": 9727,
  "sourceHeading": "Product of Array Except Self — LC 238"
}
---
### 9.6 Product of Array Except Self — LC 238

Instead of prefix sums, use prefix and suffix products.

```java
public int[] productExceptSelf(int[] nums) {

    int[] ans = new int[nums.length];

    int prefix = 1;

    for (int i = 0; i < nums.length; i++) {

        ans[i] = prefix;

        prefix *= nums[i];
    }

    int suffix = 1;

    for (int i = nums.length - 1; i >= 0; i--) {

        ans[i] *= suffix;

        suffix *= nums[i];
    }

    return ans;
}
```


| Position | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- |
| Original | 1 | 2 | 3 | 4 |
| Prefix | 1 | 1 | 2 | 6 |
| Suffix | 24 | 12 | 4 | 1 |
| Product | 24 | 12 | 8 | 6 |

This avoids division and works with zeros under the problem&#x27;s product constraints.

Time: O(n). Auxiliary space: O(1), excluding result.
