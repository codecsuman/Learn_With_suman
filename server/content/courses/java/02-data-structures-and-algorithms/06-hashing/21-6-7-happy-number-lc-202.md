---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-hashing-6-7-happy-number-lc-202",
  "slug": "6-7-happy-number-lc-202",
  "title": "6.7 Happy Number — LC 202",
  "order": 21,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Hashing",
  "difficulty": "beginner"
}
---
## 6.7 Happy Number — LC 202

**Difficulty:** Easy

[Practice on LeetCode](https://leetcode.com/problems/happy-number/)

### Problem statement

Repeatedly replace a positive number with the sum of the squares of its digits.

If the result eventually becomes `1`, it is a happy number.

### Example

```text
Input: 19

1² + 9² = 82
8² + 2² = 68
6² + 8² = 100
1² + 0² + 0² = 1

Output: true
```

### Approach

Use a HashSet to detect repeated values and prevent an infinite cycle.

### Java solution

```java
import java.util.*;

class Solution {

    public boolean isHappy(int n) {

        HashSet<Integer> seen = new HashSet<>();

        while (n != 1 && !seen.contains(n)) {

            seen.add(n);

            n = getSquareSum(n);
        }

        return n == 1;
    }

    private int getSquareSum(int n) {

        int sum = 0;

        while (n > 0) {

            int digit = n % 10;

            sum += digit * digit;

            n /= 10;
        }

        return sum;
    }
}
```

### Important operations

| Operation | Purpose |
|---|---|
| `n % 10` | Extract last digit |
| `digit * digit` | Calculate square |
| `n /= 10` | Remove last digit |
| `seen.contains(n)` | Detect a cycle |

### Complexity

- Time — O(log n) for digit processing and the bounded subsequent sequence.
- Space — O(1) for Java's fixed-width positive integers.

An alternative solution uses Floyd's cycle detection algorithm.
