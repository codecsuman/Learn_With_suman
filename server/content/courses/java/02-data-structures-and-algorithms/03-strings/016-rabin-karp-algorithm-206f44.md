---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-strings-rabin-karp-algorithm-206f442c5d",
  "slug": "rabin-karp-algorithm",
  "title": "Rabin-Karp algorithm",
  "order": 16,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 6557,
  "sourceEndLine": 6610,
  "sourceHeading": "Rabin-Karp Algorithm"
}
---
### 3.16 Rabin-Karp Algorithm

Rabin-Karp compares rolling hash values of the pattern and text windows.

A hash match is verified by comparing actual characters to avoid false matches caused by collisions.

```java
static int rabinKarp(String text, String pattern) {

    int n = text.length();
    int m = pattern.length();

    if (m == 0) return 0;
    if (m > n) return -1;

    long base = 256;
    long mod = 1_000_000_007L;

    long power = 1;
    long ph = 0;
    long th = 0;

    for (int i = 0; i < m; i++) {

        ph = (ph * base + pattern.charAt(i)) % mod;

        th = (th * base + text.charAt(i)) % mod;

        if (i < m - 1) {

            power = power * base % mod;
        }
    }

    for (int i = 0; i <= n - m; i++) {

        if (ph == th && text.startsWith(pattern, i)) {

            return i;
        }

        if (i < n - m) {

            th = (th - text.charAt(i) * power % mod
                  + mod) % mod;

            th = (th * base + text.charAt(i + m)) % mod;
        }
    }

    return -1;
}
```

Expected time with well-distributed hashes: O(n+m).

Worst-case time: O(nm).

Space: O(1).
