---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-mathematics-and-number-theory-20-3-prime-factorization",
  "slug": "20-3-prime-factorization",
  "title": "20.3 Prime Factorization",
  "order": 14,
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
## 20.3 Prime Factorization

```java
static void primeFactors(int n) {

    for (int i = 2; (long) i * i <= n; i++) {

        while (n % i == 0) {

            System.out.print(i + " ");

            n /= i;
        }
    }

    if (n > 1) {

        System.out.print(n);
    }
}
```

```text
Input: 60
Output: 2 2 3 5
```

Time O(√n).
