---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-strings-10-reverse-words-in-a-string-lc-151",
  "slug": "10-reverse-words-in-a-string-lc-151",
  "title": "10. Reverse Words in a String — LC 151",
  "order": 29,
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
## 10. Reverse Words in a String — LC 151

[Practice on LeetCode](https://leetcode.com/problems/reverse-words-in-a-string/)

```text
Input: "  the sky is blue  "
Output: "blue is sky the"
```

```java
public String reverseWords(String s) {

    String[] words = s.trim().split("\\s+");

    StringBuilder result = new StringBuilder();

    for (int i = words.length - 1; i >= 0; i--) {

        if (result.length() > 0) {
            result.append(" ");
        }

        result.append(words[i]);
    }

    return result.toString();
}
```

**Time:** O(n)

**Space:** O(n)
