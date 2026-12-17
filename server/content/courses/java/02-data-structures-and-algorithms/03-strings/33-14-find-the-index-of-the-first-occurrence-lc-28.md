---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-strings-14-find-the-index-of-the-first-occurrence-lc-28",
  "slug": "14-find-the-index-of-the-first-occurrence-lc-28",
  "title": "14. Find the Index of the First Occurrence — LC 28",
  "order": 33,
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
## 14. Find the Index of the First Occurrence — LC 28

[Practice on LeetCode](https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/)

```text
Haystack: "sadbutsad"
Needle: "sad"

Output: 0
```

### Brute-force pattern matching

```java
public int strStr(String haystack, String needle) {

    int n = haystack.length();
    int m = needle.length();

    for (int i = 0; i <= n - m; i++) {

        int j = 0;

        while (j < m &&
               haystack.charAt(i + j) == needle.charAt(j)) {

            j++;
        }

        if (j == m) {
            return i;
        }
    }

    return -1;
}
```

**Time:** O(n × m) worst case

**Space:** O(1)

An efficient alternative is the KMP algorithm.
