---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-advanced-data-struc-rolling-hash-0c9a68312e",
  "slug": "rolling-hash",
  "title": "Rolling hash",
  "order": 10,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 17470,
  "sourceEndLine": 17522,
  "sourceHeading": "Rolling Hash"
}
---
### 23.10 Rolling Hash

Rolling hash enables efficient substring hash computation.


### A polynomial prefix hash can be defined as:


```text
\[
H[i+1]=(H[i]\times B+c_i)\bmod M
\]
```

Then a substring&#x27;s normalized hash is obtained using prefix subtraction.

```java
class RollingHash {

    private final long mod = 1_000_000_007L;
    private final long base = 911382323L;

    private long[] hash;
    private long[] power;

    RollingHash(String s) {

        int n = s.length();

        hash = new long[n+1];

        power = new long[n+1];

        power[0] = 1;

        for (int i = 0; i < n; i++) {

            power[i+1] = power[i] * base % mod;

            hash[i+1] =
                (hash[i] * base + s.charAt(i) + 1) % mod;
        }
    }

    // Hash of inclusive substring [l,r]
    public long getHash(int l, int r) {

        long result = hash[r+1]
            - hash[l] * power[r-l+1] % mod;

        return (result + mod) % mod;
    }
}
```

Preprocessing: O(n). Substring hash query: O(1).

Hash collisions are possible. Use direct verification when exact correctness is required, or carefully designed multiple hashes for probabilistic matching.
Applications
- Rabin-Karp.
- Duplicate substring detection.
- Substring comparison.
- Longest duplicate substring.
- String matching in competitive programming.
