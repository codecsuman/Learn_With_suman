---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-strings-1-reverse-string-lc-344",
  "slug": "1-reverse-string-lc-344",
  "title": "1. Reverse String — LC 344",
  "order": 20,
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
## 1. Reverse String — LC 344

[Practice on LeetCode](https://leetcode.com/problems/reverse-string/)

```text
Input: ['h','e','l','l','o']
Output: ['o','l','l','e','h']
```

```java
public void reverseString(char[] s) {

    int left = 0;
    int right = s.length - 1;

    while (left < right) {

        char temp = s[left];

        s[left] = s[right];
        s[right] = temp;

        left++;
        right--;
    }
}
```

**Technique:** Two pointers

**Time:** O(n)

**Space:** O(1)
