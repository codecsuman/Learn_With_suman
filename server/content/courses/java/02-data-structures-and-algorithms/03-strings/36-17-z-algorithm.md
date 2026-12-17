---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-strings-17-z-algorithm",
  "slug": "17-z-algorithm",
  "title": "17. Z Algorithm",
  "order": 36,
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
## 17. Z Algorithm

### Purpose

The Z algorithm finds the length of the longest substring starting at each index that matches the prefix of the complete string.

Example:

```text
String: aabxaab
Z:      [0,1,0,0,3,1,0]
```

At index 4, `"aab"` matches the first three characters of the string.

### Java implementation

```java
public int[] zAlgorithm(String s) {

    int n = s.length();

    int[] z = new int[n];

    int left = 0;
    int right = 0;

    for (int i = 1; i < n; i++) {

        // Reuse information from the current match
        if (i <= right) {

            z[i] = Math.min(
                right - i + 1,
                z[i - left]
            );
        }

        // Extend the match
        while (i + z[i] < n &&
               s.charAt(z[i]) == s.charAt(i + z[i])) {

            z[i]++;
        }

        // Update the matching interval
        if (i + z[i] - 1 > right) {

            left = i;

            right = i + z[i] - 1;
        }
    }

    return z;
}
```

### Pattern searching using Z

Combine the pattern and text using a delimiter absent from both.

```text
Pattern: abc
Text: xabcabc

Combined: abc$xabcabc
```

Every position in the text section where the Z value equals the pattern length represents a match.

**Time:** O(n + m)

**Space:** O(n + m)

### String searching algorithm comparison

| Algorithm | Typical time | Worst time | Extra space |
|---|---|---|---|
| Naive matching | Input-dependent | O(nm) | O(1) |
| KMP | O(n+m) | O(n+m) | O(m) |
| Rabin-Karp | O(n+m) with few collisions | O(nm) | O(1) |
| Z algorithm | O(n+m) | O(n+m) | O(n+m) |
