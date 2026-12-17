---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-mathematics-and-num-prime-factorization-1c1a419fdc",
  "slug": "prime-factorization",
  "title": "Prime factorization",
  "order": 3,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 16305,
  "sourceEndLine": 16329,
  "sourceHeading": "Prime Factorization"
}
---
### 20.3 Prime Factorization

Divide repeatedly by every possible factor until no more factors remain.

```java
static List<Integer> factors(int n) {

    List<Integer> ans = new ArrayList<>();

    for (int p = 2; (long)p*p <= n; p++) {

        while (n % p == 0) {

            ans.add(p);

            n /= p;
        }
    }

    if (n > 1) ans.add(n);

    return ans;
}
```

Assumes positive n.

For 60: [2,2,3,5].

Worst-case time: O(√n). For multiple queries, precompute smallest prime factors using a sieve.
