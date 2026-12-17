---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-mathematics-and-number-theory-20-2-sieve-of-eratosthenes-lc-204",
  "slug": "20-2-sieve-of-eratosthenes-lc-204",
  "title": "20.2 Sieve of Eratosthenes — LC 204",
  "order": 13,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Mathematics and Number Theory",
  "difficulty": "beginner"
}
---
## 20.2 Sieve of Eratosthenes — LC 204

Find all prime numbers smaller than `n`.

```java
public int countPrimes(int n) {

    if (n <= 2) return 0;

    boolean[] composite = new boolean[n];

    for (int i = 2; (long) i * i < n; i++) {

        if (!composite[i]) {

            for (long j = (long) i * i;
                 j < n;
                 j += i) {

                composite[(int) j] = true;
            }
        }
    }

    int count = 0;

    for (int i = 2; i < n; i++) {

        if (!composite[i]) {

            count++;
        }
    }

    return count;
}
```

Time O(n log log n), space O(n).
