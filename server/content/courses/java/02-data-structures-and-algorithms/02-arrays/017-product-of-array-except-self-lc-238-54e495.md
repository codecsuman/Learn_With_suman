---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-product-of-array-except-self-lc-238-54e4950708",
  "slug": "product-of-array-except-self-lc-238",
  "title": "Product of Array Except Self — LC 238",
  "order": 17,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "Medium",
  "leetcode": 238,
  "difficulty": "medium",
  "sourceStartLine": 5589,
  "sourceEndLine": 5621,
  "sourceHeading": "Product of Array Except Self — LC 238"
}
---
### 2.17 Product of Array Except Self — LC 238

Technique: Prefix and suffix products.

```java
public int[] productExceptSelf(int[] nums) {

    int n = nums.length;

    int[] ans = new int[n];

    int prefix = 1;

    for (int i = 0; i < n; i++) {

        ans[i] = prefix;

        prefix *= nums[i];
    }

    int suffix = 1;

    for (int i = n - 1; i >= 0; i--) {

        ans[i] *= suffix;

        suffix *= nums[i];
    }

    return ans;
}
```


| Input | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- |
| Prefix product | 1 | 1 | 2 | 6 |
| Suffix product | 24 | 12 | 4 | 1 |
| Result | 24 | 12 | 8 | 6 |

Time: O(n). Auxiliary space: O(1), excluding result array.
