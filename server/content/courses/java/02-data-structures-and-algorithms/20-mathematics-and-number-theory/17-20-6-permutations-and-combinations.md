---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-mathematics-and-number-theory-20-6-permutations-and-combinations",
  "slug": "20-6-permutations-and-combinations",
  "title": "20.6 Permutations and Combinations",
  "order": 17,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Mathematics and Number Theory",
  "difficulty": "intermediate"
}
---
## 20.6 Permutations and Combinations

### Permutation

Order matters.

\[
{}^nP_r=\frac{n!}{(n-r)!}
\]

### Combination

Order does not matter.

\[
{}^nC_r=\frac{n!}{r!(n-r)!}
\]

Example:

- `5P2 = 20`
- `5C2 = 10`

### Practice problems

| Problem | Approach |
|---|---|
| LC 118 — Pascal's Triangle | Add two adjacent values from the previous row |
| LC 204 — Count Primes | Sieve |
| LC 50 — Pow(x,n) | Binary exponentiation, convert exponent to long before negating |
| LC 172 — Factorial Trailing Zeroes | Count factors of 5, 25, 125 and so on |

### Trailing zeroes implementation

```java
public int trailingZeroes(int n) {

    int count = 0;

    while (n > 0) {

        n /= 5;

        count += n;
    }

    return count;
}
```
