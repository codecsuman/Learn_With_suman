---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-strings-string-compression-lc-443-2890db8712",
  "slug": "string-compression-lc-443",
  "title": "String Compression — LC 443",
  "order": 9,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 443,
  "sourceStartLine": 6245,
  "sourceEndLine": 6285,
  "sourceHeading": "String Compression — LC 443"
}
---
### 3.9 String Compression — LC 443

Use one pointer to read equal-character groups and another to write compressed values.

```java
public int compress(char[] chars) {

    int write = 0;
    int i = 0;

    while (i < chars.length) {

        char current = chars[i];
        int j = i;

        while (j < chars.length &&
               chars[j] == current) {

            j++;
        }

        chars[write++] = current;

        int count = j - i;

        if (count > 1) {

            for (char digit :
                    Integer.toString(count).toCharArray()) {

                chars[write++] = digit;
            }
        }

        i = j;
    }

    return write;
}
```

Input: [&#x27;a&#x27;,&#x27;a&#x27;,&#x27;b&#x27;,&#x27;b&#x27;,&#x27;c&#x27;,&#x27;c&#x27;,&#x27;c&#x27;]

Compressed prefix: [&#x27;a&#x27;,&#x27;2&#x27;,&#x27;b&#x27;,&#x27;2&#x27;,&#x27;c&#x27;,&#x27;3&#x27;].

Time: O(n). Auxiliary space: O(log n) with temporary count-to-string conversion; bounded digit storage for ordinary Java int constraints.
