---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-bit-manipulation-19-6-generate-subsets-using-bitmasking",
  "slug": "19-6-generate-subsets-using-bitmasking",
  "title": "19.6 Generate Subsets Using Bitmasking",
  "order": 20,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Bit Manipulation",
  "difficulty": "intermediate"
}
---
## 19.6 Generate Subsets Using Bitmasking

```java
static List<List<Integer>> subsets(int[] nums) {

    int n = nums.length;

    List<List<Integer>> result = new ArrayList<>();

    for (int mask = 0; mask < (1 << n); mask++) {

        List<Integer> current = new ArrayList<>();

        for (int i = 0; i < n; i++) {

            if ((mask & (1 << i)) != 0) {

                current.add(nums[i]);
            }
        }

        result.add(current);
    }

    return result;
}
```

This `int` implementation requires `n < 31` and is practical only for small inputs.

Time O(n × 2ⁿ).

### Remaining problems

| Problem | Approach |
|---|---|
| LC 338 — Counting Bits | `dp[i] = dp[i >> 1] + (i & 1)` |
| LC 137 — Single Number II | Count each bit modulo three |
| LC 260 — Single Number III | Separate elements using a differing set bit |
| LC 190 — Reverse Bits | Process all 32 bits using unsigned shifts |
| LC 371 — Sum of Two Integers | XOR for partial sum and AND for carry |
