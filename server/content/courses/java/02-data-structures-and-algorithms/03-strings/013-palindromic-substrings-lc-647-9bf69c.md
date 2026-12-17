---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-strings-palindromic-substrings-lc-647-9bf69c3773",
  "slug": "palindromic-substrings-lc-647",
  "title": "Palindromic Substrings — LC 647",
  "order": 13,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 647,
  "sourceStartLine": 6414,
  "sourceEndLine": 6446,
  "sourceHeading": "Palindromic Substrings — LC 647"
}
---
### 3.13 Palindromic Substrings — LC 647

Use the same center expansion technique, but count every successful expansion.

```java
public int countSubstrings(String s) {

    int count = 0;

    for (int i = 0; i < s.length(); i++) {

        count += expand(s, i, i);

        count += expand(s, i, i + 1);
    }

    return count;
}

private int expand(String s, int l, int r) {

    int count = 0;

    while (l >= 0 && r < s.length() &&
           s.charAt(l) == s.charAt(r)) {

        count++;
        l--;
        r++;
    }

    return count;
}
```

For &quot;aaa&quot;, there are 6 palindromic substrings counting occurrences: three single characters, two &quot;aa&quot; occurrences, and one &quot;aaa&quot;.

Time: O(n²). Space: O(1).
