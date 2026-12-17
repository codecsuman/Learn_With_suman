---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-strings-4-longest-common-prefix-lc-14",
  "slug": "4-longest-common-prefix-lc-14",
  "title": "4. Longest Common Prefix — LC 14",
  "order": 23,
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
## 4. Longest Common Prefix — LC 14

[Practice on LeetCode](https://leetcode.com/problems/longest-common-prefix/)

```text
Input: ["flower","flow","flight"]
Output: "fl"
```

### Approach — Vertical scanning

Compare characters at the same position across all strings.

```java
public String longestCommonPrefix(String[] strs) {

    if (strs.length == 0) {
        return "";
    }

    for (int i = 0; i < strs[0].length(); i++) {

        char current = strs[0].charAt(i);

        for (int j = 1; j < strs.length; j++) {

            if (i >= strs[j].length() ||
                strs[j].charAt(i) != current) {

                return strs[0].substring(0, i);
            }
        }
    }

    return strs[0];
}
```

**Time:** O(S), where S is the total input length.

**Auxiliary space:** O(1), excluding the returned string.
