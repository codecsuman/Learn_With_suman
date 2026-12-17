---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-strings-12-longest-palindromic-substring-lc-5",
  "slug": "12-longest-palindromic-substring-lc-5",
  "title": "12. Longest Palindromic Substring — LC 5",
  "order": 31,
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
## 12. Longest Palindromic Substring — LC 5

[Practice on LeetCode](https://leetcode.com/problems/longest-palindromic-substring/)

```text
Input: "babad"
Output: "bab" or "aba"
```

### Approach — Expand around center

A palindrome can have an odd or even length.

```text
Odd:  aba
Even: abba
```

```java
public String longestPalindrome(String s) {

    if (s.isEmpty()) {
        return "";
    }

    int start = 0;
    int end = 0;

    for (int i = 0; i < s.length(); i++) {

        int odd = expand(s, i, i);

        int even = expand(s, i, i + 1);

        int length = Math.max(odd, even);

        if (length > end - start + 1) {

            start = i - (length - 1) / 2;

            end = i + length / 2;
        }
    }

    return s.substring(start, end + 1);
}

private int expand(String s, int left, int right) {

    while (left >= 0 &&
           right < s.length() &&
           s.charAt(left) == s.charAt(right)) {

        left--;
        right++;
    }

    return right - left - 1;
}
```

**Time:** O(n²)

**Auxiliary space:** O(1)

**Advanced follow-up:** Manacher's algorithm can solve this in O(n) time.
