---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-strings-2-valid-palindrome-lc-125",
  "slug": "2-valid-palindrome-lc-125",
  "title": "2. Valid Palindrome — LC 125",
  "order": 21,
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
## 2. Valid Palindrome — LC 125

[Practice on LeetCode](https://leetcode.com/problems/valid-palindrome/)

A palindrome reads the same forward and backward after ignoring case and non-alphanumeric characters.

```text
Input: "A man, a plan, a canal: Panama"
Output: true
```

```java
public boolean isPalindrome(String s) {

    int left = 0;
    int right = s.length() - 1;

    while (left < right) {

        // Ignore special characters from the left
        while (left < right &&
               !Character.isLetterOrDigit(s.charAt(left))) {

            left++;
        }

        // Ignore special characters from the right
        while (left < right &&
               !Character.isLetterOrDigit(s.charAt(right))) {

            right--;
        }

        char a = Character.toLowerCase(s.charAt(left));
        char b = Character.toLowerCase(s.charAt(right));

        if (a != b) {
            return false;
        }

        left++;
        right--;
    }

    return true;
}
```

**Time:** O(n)

**Space:** O(1)
