---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-strings-16-rabin-karp-algorithm",
  "slug": "16-rabin-karp-algorithm",
  "title": "16. Rabin-Karp Algorithm",
  "order": 35,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Strings",
  "difficulty": "intermediate"
}
---
## 16. Rabin-Karp Algorithm

### Purpose

Search for a pattern using hashing and a rolling hash.

### Working principle

1. Calculate the pattern hash.
2. Calculate the first text window hash.
3. Compare both hash values.
4. Verify characters when hashes match.
5. Update the hash as the window moves.

```java
public int rabinKarp(String text, String pattern) {

    int n = text.length();
    int m = pattern.length();

    if (m == 0) return 0;
    if (m > n) return -1;

    long base = 256;
    long mod = 1_000_000_007L;

    long patternHash = 0;
    long windowHash = 0;
    long power = 1;

    for (int i = 0; i < m - 1; i++) {
        power = (power * base) % mod;
    }

    // Calculate initial hashes
    for (int i = 0; i < m; i++) {

        patternHash =
            (patternHash * base + pattern.charAt(i)) % mod;

        windowHash =
            (windowHash * base + text.charAt(i)) % mod;
    }

    for (int i = 0; i <= n - m; i++) {

        if (patternHash == windowHash &&
            text.regionMatches(i, pattern, 0, m)) {

            return i;
        }

        if (i < n - m) {

            // Remove outgoing character
            windowHash =
                (windowHash - text.charAt(i) * power % mod
                 + mod) % mod;

            // Add incoming character
            windowHash =
                (windowHash * base + text.charAt(i + m)) % mod;
        }
    }

    return -1;
}
```

### Hash collision

Two different strings can produce the same hash value. Character verification prevents false matches.

**Typical time with few collisions:** O(n + m)

**Worst-case time:** O(n × m)

**Space:** O(1)
