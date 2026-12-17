---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-strings-longest-palindromic-substring-lc-5-0a204b502e",
  "slug": "longest-palindromic-substring-lc-5",
  "title": "Longest Palindromic Substring — LC 5",
  "order": 12,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 5,
  "sourceStartLine": 6363,
  "sourceEndLine": 6413,
  "sourceHeading": "Longest Palindromic Substring — LC 5"
}
---
### 3.12 Longest Palindromic Substring — LC 5

Technique: Expand around every possible center.

A palindrome may have an odd-length center at one character or an even-length center between two characters.

```java
public String longestPalindrome(String s) {

    if (s.isEmpty()) return "";

    int start = 0;
    int end = 0;

    for (int i = 0; i < s.length(); i++) {

        int odd = expand(s, i, i);

        int even = expand(s, i, i + 1);

        int len = Math.max(odd, even);

        if (len > end - start + 1) {

            start = i - (len - 1) / 2;
            end = i + len / 2;
        }
    }

    return s.substring(start, end + 1);
}

private int expand(String s, int l, int r) {

    while (l >= 0 && r < s.length() &&
           s.charAt(l) == s.charAt(r)) {

        l--;
        r++;
    }

    return r - l - 1;
}
```

Odd-length palindrome — center at index 2r
a
c
a
r
← Expand outwards from c →
Even-length palindrome — center between indices 1 and 2a
b
b
a
Time: O(n²). Space: O(1), excluding output. Manacher&#x27;s algorithm can achieve O(n) time.
