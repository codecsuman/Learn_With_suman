---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-strings-9-string-compression-lc-443",
  "slug": "9-string-compression-lc-443",
  "title": "9. String Compression — LC 443",
  "order": 28,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Strings",
  "difficulty": "beginner"
}
---
## 9. String Compression — LC 443

[Practice on LeetCode](https://leetcode.com/problems/string-compression/)

```text
Input: ['a','a','b','b','c','c','c']
Output length: 6

Compressed prefix: ['a','2','b','2','c','3']
```

```java
public int compress(char[] chars) {

    int read = 0;
    int write = 0;

    while (read < chars.length) {

        char current = chars[read];

        int count = 0;

        // Count consecutive equal characters
        while (read < chars.length &&
               chars[read] == current) {

            read++;
            count++;
        }

        chars[write++] = current;

        if (count > 1) {

            for (char digit :
                 Integer.toString(count).toCharArray()) {

                chars[write++] = digit;
            }
        }
    }

    return write;
}
```

**Time:** O(n)

**Auxiliary space:** O(log n) for temporary count digits in a general analysis, bounded by a small constant for Java `int`.
