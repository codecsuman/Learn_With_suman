---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-hashing-happy-number-lc-202-6938a9acb8",
  "slug": "happy-number-lc-202",
  "title": "Happy Number — LC 202",
  "order": 6,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 202,
  "sourceStartLine": 8018,
  "sourceEndLine": 8046,
  "sourceHeading": "Happy Number — LC 202"
}
---
### 6.6 Happy Number — LC 202

Repeatedly replace a number by the sum of squares of its digits. Determine whether the sequence reaches 1 or enters a cycle.

```java
public boolean isHappy(int n) {

    Set<Integer> seen = new HashSet<>();

    while (n != 1 && seen.add(n)) {

        int sum = 0;

        while (n > 0) {

            int digit = n % 10;

            sum += digit * digit;

            n /= 10;
        }

        n = sum;
    }

    return n == 1;
}
```


### For n = 19:


### 19 → 82 → 68 → 100 → 1

For an ordinary positive Java int, the subsequent states become bounded after the first digit-processing step.

Time: O(log n) digit-processing growth with bounded subsequent work for fixed-width decimal integers. Space: O(1) under the fixed-width input constraint. Floyd&#x27;s cycle detection avoids the set.
