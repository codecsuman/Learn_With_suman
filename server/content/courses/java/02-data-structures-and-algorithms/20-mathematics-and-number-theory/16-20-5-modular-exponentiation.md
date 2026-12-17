---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-mathematics-and-number-theory-20-5-modular-exponentiation",
  "slug": "20-5-modular-exponentiation",
  "title": "20.5 Modular Exponentiation",
  "order": 16,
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
## 20.5 Modular Exponentiation

Calculate \(a^b\bmod m\) efficiently.

```java
static long modPower(long a, long b, int mod) {

    if (b < 0 || mod <= 0) {
        throw new IllegalArgumentException();
    }

    long result = 1 % mod;

    a = Math.floorMod(a, (long) mod);

    while (b > 0) {

        if ((b & 1) == 1) {

            result = (result * a) % mod;
        }

        a = (a * a) % mod;

        b >>= 1;
    }

    return result;
}
```

Time O(log b), space O(1).
