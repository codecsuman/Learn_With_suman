---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-8-missing-number-lc-268",
  "slug": "8-missing-number-lc-268",
  "title": "8. Missing Number — LC 268",
  "order": 36,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Easy",
  "difficulty": "easy"
}
---
## 8. Missing Number — LC 268

[Practice on LeetCode](https://leetcode.com/problems/missing-number/)

```text
Input: [3, 0, 1]
Output: 2
```

The array contains distinct numbers from `0` to `n`, with exactly one missing number.

### Approach — Mathematical formula

\[
Sum=\frac{n(n+1)}{2}
\]

```java
public int missingNumber(int[] nums) {

    int n = nums.length;

    long expected = (long) n * (n + 1L) / 2;

    long actual = 0;

    for (int num : nums) {
        actual += num;
    }

    return (int) (expected - actual);
}
```

### Alternative — XOR

```java
public int missingNumber(int[] nums) {

    int result = nums.length;

    for (int i = 0; i < nums.length; i++) {

        result ^= i;
        result ^= nums[i];
    }

    return result;
}
```

XOR properties:

```text
a ^ a = 0
a ^ 0 = a
```

Matching numbers cancel each other, leaving the missing value.

**Time:** O(n)

**Space:** O(1)
