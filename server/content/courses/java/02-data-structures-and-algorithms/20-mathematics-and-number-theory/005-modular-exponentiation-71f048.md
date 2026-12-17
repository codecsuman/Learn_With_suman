---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-mathematics-and-num-modular-exponentiation-71f048f161",
  "slug": "modular-exponentiation",
  "title": "Modular exponentiation",
  "order": 5,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 16341,
  "sourceEndLine": 16365,
  "sourceHeading": "Modular Exponentiation"
}
---
### 20.5 Modular Exponentiation

Calculate \(a^b \bmod m\) efficiently.

```java
static long modPow(long a, long b, int mod) {

    if (b < 0 || mod <= 0)
        throw new IllegalArgumentException();

    long result = 1L % mod;

    a = Math.floorMod(a, (long) mod);

    while (b > 0) {

        if ((b & 1) != 0)

            result = result * a % mod;

        a = a * a % mod;

        b >>= 1;
    }

    return result;
}
```

Time: O(log b). Space: O(1).
