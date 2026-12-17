---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-strings-string-to-integer-atoi-lc-8-396b270353",
  "slug": "string-to-integer-atoi-lc-8",
  "title": "String to Integer (atoi) — LC 8",
  "order": 11,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 8,
  "sourceStartLine": 6310,
  "sourceEndLine": 6362,
  "sourceHeading": "String to Integer (atoi) — LC 8"
}
---
### 3.11 String to Integer (atoi) — LC 8


### Important edge cases:

- Leading spaces.
- Optional positive or negative sign.
- Consecutive digits.
- Stop at the first nondigit.
- Clamp the result to the 32-bit signed integer range.

```java
public int myAtoi(String s) {

    int i = 0;
    int n = s.length();
    int sign = 1;

    long result = 0;

    while (i < n && s.charAt(i) == ' ') i++;

    if (i < n && (s.charAt(i) == '+' ||
                  s.charAt(i) == '-')) {

        if (s.charAt(i) == '-') sign = -1;

        i++;
    }

    while (i < n &&
           s.charAt(i) >= '0' &&
           s.charAt(i) <= '9') {

        result = result * 10 + s.charAt(i) - '0';

        if (sign * result > Integer.MAX_VALUE) {

            return Integer.MAX_VALUE;
        }

        if (sign * result < Integer.MIN_VALUE) {

            return Integer.MIN_VALUE;
        }

        i++;
    }

    return (int) (sign * result);
}
```


| Input | Output |
| --- | --- |
| &quot;&quot;&quot;42&quot;&quot;&quot; | 42 |
| &quot;&quot;&quot;   -42&quot;&quot;&quot; | -42 |
| &quot;&quot;&quot;4193 words&quot;&quot;&quot; | 4193 |
| &quot;&quot;&quot;words 123&quot;&quot;&quot; | 0 |
| &quot;&quot;&quot;99999999999&quot;&quot;&quot; | 2147483647 |

Time: O(n). Space: O(1).
