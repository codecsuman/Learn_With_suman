---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-strings-kmp-algorithm-fa7eb791f9",
  "slug": "kmp-algorithm",
  "title": "KMP algorithm",
  "order": 15,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 6474,
  "sourceEndLine": 6556,
  "sourceHeading": "KMP Algorithm"
}
---
### 3.15 KMP Algorithm

KMP stands for Knuth-Morris-Pratt.

It avoids rechecking characters by using the LPS array.
What is LPS?
Longest Proper Prefix which is also a Suffix.


### For pattern &quot;ABABAC&quot;:


| Position | Character | LPS |
| --- | --- | --- |
| 0 | A | 0 |
| 1 | B | 0 |
| 2 | A | 1 |
| 3 | B | 2 |
| 4 | A | 3 |
| 5 | C | 0 |

At index 4, the prefix &quot;ABA&quot; is also the suffix of &quot;ABABA&quot;.
Java implementation

```java
private int[] buildLPS(String pattern) {

    int[] lps = new int[pattern.length()];

    int len = 0;
    int i = 1;

    while (i < pattern.length()) {

        if (pattern.charAt(i) ==
            pattern.charAt(len)) {

            lps[i++] = ++len;

        } else if (len > 0) {

            len = lps[len - 1];

        } else {

            lps[i++] = 0;
        }
    }

    return lps;
}

public int strStr(String text, String pattern) {

    if (pattern.isEmpty()) return 0;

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

            j = lps[j - 1];

        } else {

            i++;
        }
    }

    return -1;
}
```

Key understanding

### When mismatching:


```java
j = lps[j - 1];
```

The pattern pointer returns to the longest previously matched prefix that could still form a valid match. The text pointer does not move backward.

Time: O(n+m). Space: O(m).
