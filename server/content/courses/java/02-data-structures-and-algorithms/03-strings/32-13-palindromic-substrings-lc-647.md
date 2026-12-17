---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-strings-13-palindromic-substrings-lc-647",
  "slug": "13-palindromic-substrings-lc-647",
  "title": "13. Palindromic Substrings — LC 647",
  "order": 32,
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
## 13. Palindromic Substrings — LC 647

[Practice on LeetCode](https://leetcode.com/problems/palindromic-substrings/)

```text
Input: "aaa"
Output: 6
```

Palindromic occurrences:

```text
"a", "a", "a", "aa", "aa", "aaa"
```

```java
public int countSubstrings(String s) {

    int count = 0;

    for (int i = 0; i < s.length(); i++) {

        count += countAround(s, i, i);

        count += countAround(s, i, i + 1);
    }

    return count;
}

private int countAround(String s, int left, int right) {

    int count = 0;

    while (left >= 0 &&
           right < s.length() &&
           s.charAt(left) == s.charAt(right)) {

        count++;

        left--;
        right++;
    }

    return count;
}
```

**Time:** O(n²)

**Space:** O(1)
