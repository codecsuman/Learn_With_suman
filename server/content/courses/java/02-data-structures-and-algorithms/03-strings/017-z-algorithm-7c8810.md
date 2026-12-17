---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-strings-z-algorithm-7c88109557",
  "slug": "z-algorithm",
  "title": "Z algorithm",
  "order": 17,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 6611,
  "sourceEndLine": 6659,
  "sourceHeading": "Z Algorithm"
}
---
### 3.17 Z Algorithm

The Z-array stores the length of the longest substring starting at each index that matches a prefix of the entire string.


### For &quot;aabxaab&quot;:

Index: 0 1 2 3 4 5 6
Char:  a a b x a a b
Z:     0 1 0 0 3 1 0

```java
static int[] zFunction(String s) {

    int n = s.length();

    int[] z = new int[n];

    int l = 0;
    int r = 0;

    for (int i = 1; i < n; i++) {

        if (i < r) {

            z[i] = Math.min(r - i, z[i - l]);
        }

        while (i + z[i] < n &&
               s.charAt(z[i]) == s.charAt(i + z[i])) {

            z[i]++;
        }

        if (i + z[i] > r) {

            l = i;
            r = i + z[i];
        }
    }

    return z;
}
```


### For pattern matching, construct:

pattern + separator + text
Choose a separator absent from both input strings. Any text position with a Z value equal to the pattern length identifies a match.

Time: O(n) for building a Z-array. Space: O(n).
Pattern matching comparison

| Algorithm | Time | Space | Technique |
| --- | --- | --- | --- |
| Brute force | O(nm) | O(1) | Compare every possible position |
| KMP | O(n+m) | O(m) | LPS/prefix information |
| Rabin-Karp | O(n+m) expected | O(1) | Rolling hash |
| Z algorithm | O(n+m) | O(n+m) | Prefix matching lengths |
