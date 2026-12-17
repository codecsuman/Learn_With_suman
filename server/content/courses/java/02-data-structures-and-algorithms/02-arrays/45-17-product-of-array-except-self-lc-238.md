---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-17-product-of-array-except-self-lc-238",
  "slug": "17-product-of-array-except-self-lc-238",
  "title": "17. Product of Array Except Self — LC 238",
  "order": 45,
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
## 17. Product of Array Except Self — LC 238

[Practice on LeetCode](https://leetcode.com/problems/product-of-array-except-self/)

```text
Input: [1,2,3,4]
Output: [24,12,8,6]
```

### Approach — Prefix and suffix products

For every position:

\[
answer[i]=leftProduct \times rightProduct
\]

```java
public int[] productExceptSelf(int[] nums) {

    int n = nums.length;

    int[] result = new int[n];

    int prefix = 1;

    // Store products to the left
    for (int i = 0; i < n; i++) {

        result[i] = prefix;

        prefix *= nums[i];
    }

    int suffix = 1;

    // Multiply by products to the right
    for (int i = n - 1; i >= 0; i--) {

        result[i] *= suffix;

        suffix *= nums[i];
    }

    return result;
}
```

### Dry run

| Index | Left product | Right product | Answer |
|---:|---:|---:|---:|
| 0 | 1 | 24 | 24 |
| 1 | 1 | 12 | 12 |
| 2 | 2 | 4 | 8 |
| 3 | 6 | 1 | 6 |

**Time:** O(n)

**Auxiliary space excluding output:** O(1)
