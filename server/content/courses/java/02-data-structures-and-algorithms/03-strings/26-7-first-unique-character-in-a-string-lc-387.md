---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-strings-7-first-unique-character-in-a-string-lc-387",
  "slug": "7-first-unique-character-in-a-string-lc-387",
  "title": "7. First Unique Character in a String — LC 387",
  "order": 26,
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
## 7. First Unique Character in a String — LC 387

[Practice on LeetCode](https://leetcode.com/problems/first-unique-character-in-a-string/)

```text
Input: "leetcode"
Output: 0
```

```java
public int firstUniqChar(String s) {

    int[] frequency = new int[26];

    // Count each character
    for (int i = 0; i < s.length(); i++) {

        frequency[s.charAt(i) - 'a']++;
    }

    // Find the first character occurring once
    for (int i = 0; i < s.length(); i++) {

        if (frequency[s.charAt(i) - 'a'] == 1) {
            return i;
        }
    }

    return -1;
}
```

**Time:** O(n)

**Space:** O(1)
