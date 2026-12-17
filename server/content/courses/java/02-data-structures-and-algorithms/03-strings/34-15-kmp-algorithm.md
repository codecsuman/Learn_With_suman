---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-strings-15-kmp-algorithm",
  "slug": "15-kmp-algorithm",
  "title": "15. KMP Algorithm",
  "order": 34,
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
## 15. KMP Algorithm

### Full form

Knuth-Morris-Pratt algorithm.

### Purpose

Efficient pattern searching by reusing information from previously matched characters.

### Important concept — LPS array

LPS means Longest Proper Prefix which is also a Suffix.

Consider the pattern:

```text
ABABCABAB
```

| Index | Character | LPS |
|---:|---|---:|
| 0 | A | 0 |
| 1 | B | 0 |
| 2 | A | 1 |
| 3 | B | 2 |
| 4 | C | 0 |
| 5 | A | 1 |
| 6 | B | 2 |
| 7 | A | 3 |
| 8 | B | 4 |

### Java implementation

```java
public int kmpSearch(String text, String pattern) {

    if (pattern.isEmpty()) {
        return 0;
    }

    int[] lps = buildLPS(pattern);

    int i = 0;
    int j = 0;

    while (i < text.length()) {

        if (text.charAt(i) == pattern.charAt(j)) {

            i++;
            j++;

            if (j == pattern.length()) {
                return i - j;
            }

        } else if (j > 0) {

            // Reuse the previous matching prefix
            j = lps[j - 1];

        } else {

            i++;
        }
    }

    return -1;
}

private int[] buildLPS(String pattern) {

    int[] lps = new int[pattern.length()];

    int length = 0;
    int i = 1;

    while (i < pattern.length()) {

        if (pattern.charAt(i) == pattern.charAt(length)) {

            length++;

            lps[i] = length;

            i++;

        } else if (length > 0) {

            length = lps[length - 1];

        } else {

            lps[i] = 0;

            i++;
        }
    }

    return lps;
}
```

### Why KMP is efficient

When a mismatch occurs after several successful character matches, the LPS array tells us how many characters can still be reused. The text pointer continues moving forward.

**Time:** O(n + m)

**Space:** O(m)
