---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-advanced-data-structures-23-10-rolling-hash",
  "slug": "23-10-rolling-hash",
  "title": "23.10 Rolling Hash",
  "order": 22,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Advanced Data Structures",
  "difficulty": "intermediate"
}
---
## 23.10 Rolling Hash

Rolling Hash allows efficient calculation of hashes for consecutive substrings.

### Applications

- Pattern searching
- Rabin-Karp algorithm
- Duplicate substring detection
- Substring comparison

### Polynomial hash

```java
long hash = 0;

long base = 31;

long mod = 1_000_000_007L;

for (char ch : s.toCharArray()) {

    hash = (hash * base + (ch - 'a' + 1)) % mod;
}
```

### Prefix hash construction

```java
int n = s.length();

long[] prefix = new long[n + 1];

long[] power = new long[n + 1];

long base = 31;

long mod = 1_000_000_007L;

power[0] = 1;

for (int i = 0; i < n; i++) {

    prefix[i + 1] = (

        prefix[i] * base
        + (s.charAt(i) - 'a' + 1)

    ) % mod;

    power[i + 1] = (power[i] * base) % mod;
}
```

### Substring hash

For inclusive indices `left` and `right`:

```java
int length = right - left + 1;

long hash = (

    prefix[right + 1]
    - prefix[left] * power[length] % mod
    + mod

) % mod;
```

- Preprocessing — O(n)
- Substring hash — O(1)
- Space — O(n)

**Important:** Different strings can have the same hash. Verify matching substrings when exact correctness is required.
