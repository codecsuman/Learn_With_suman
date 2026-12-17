---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-strings-find-the-index-of-the-first-occurrence-in-a-s-a79b1a4889",
  "slug": "find-the-index-of-the-first-occurrence-in-a-string-lc-28",
  "title": "Find the Index of the First Occurrence in a String — LC 28",
  "order": 14,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 28,
  "sourceStartLine": 6447,
  "sourceEndLine": 6473,
  "sourceHeading": "Find First Occurrence in a String — LC 28"
}
---
### 3.14 Find First Occurrence in a String — LC 28

Brute-force pattern matching

```java
public int strStr(String haystack, String needle) {

    for (int i = 0;
         i <= haystack.length() - needle.length();
         i++) {

        int j = 0;

        while (j < needle.length() &&
               haystack.charAt(i + j) == needle.charAt(j)) {

            j++;
        }

        if (j == needle.length()) {

            return i;
        }
    }

    return -1;
}
```

Time: O(n × m) upper bound. Space: O(1).

For efficient pattern matching, learn KMP next.
