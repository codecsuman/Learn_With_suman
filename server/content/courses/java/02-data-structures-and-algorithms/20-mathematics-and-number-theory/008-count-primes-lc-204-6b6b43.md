---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-mathematics-and-num-count-primes-lc-204-6b6b4382d4",
  "slug": "count-primes-lc-204",
  "title": "Count Primes — LC 204",
  "order": 8,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 204,
  "sourceStartLine": 16421,
  "sourceEndLine": 16436,
  "sourceHeading": "Count Primes — LC 204"
}
---
### 20.8 Count Primes — LC 204

Use the Sieve of Eratosthenes to count primes strictly less than n.

```java
public int countPrimes(int n) {

    if (n <= 2) return 0;

    boolean[] prime = sieve(n-1);

    int count = 0;

    for (boolean p : prime)
        if (p) count++;

    return count;
}
```

Time: O(n log log n). Space: O(n).
