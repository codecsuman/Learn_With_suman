---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-prefix-sum-range-sum-query-lc-303-28ea25072a",
  "slug": "range-sum-query-lc-303",
  "title": "Range Sum Query — LC 303",
  "order": 3,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 303,
  "sourceStartLine": 9598,
  "sourceEndLine": 9625,
  "sourceHeading": "Range Sum Query — LC 303"
}
---
### 9.3 Range Sum Query — LC 303

Precompute prefix sums once, then answer each query in constant time.

```java
class NumArray {

    private final int[] prefix;

    public NumArray(int[] nums) {

        prefix = new int[nums.length + 1];

        for (int i = 0; i < nums.length; i++) {

            prefix[i + 1] = prefix[i] + nums[i];
        }
    }

    public int sumRange(int left, int right) {

        return prefix[right + 1] - prefix[left];
    }
}
```

Preprocessing: O(n).

Each query: O(1).

Space: O(n).

For arrays with frequent updates, learn Fenwick trees or segment trees later.
