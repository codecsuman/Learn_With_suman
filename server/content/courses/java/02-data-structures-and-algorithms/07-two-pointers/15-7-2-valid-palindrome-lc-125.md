---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-two-pointers-7-2-valid-palindrome-lc-125",
  "slug": "7-2-valid-palindrome-lc-125",
  "title": "7.2 Valid Palindrome — LC 125",
  "order": 15,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Two Pointers",
  "difficulty": "beginner"
}
---
## 7.2 Valid Palindrome — LC 125

**Difficulty:** Easy

[Practice on LeetCode](https://leetcode.com/problems/valid-palindrome/)

### Problem statement

Determine whether a string is a palindrome after ignoring non-alphanumeric characters and differences in letter case.

```text
Input: "A man, a plan, a canal: Panama"
Output: true
```

### Approach

1. Place one pointer at the beginning.
2. Place another pointer at the end.
3. Skip non-alphanumeric characters.
4. Compare lowercase characters.
5. Move both pointers inward.

### Java solution

```java
class Solution {

    public boolean isPalindrome(String s) {

        int left = 0;
        int right = s.length() - 1;

        while (left < right) {

            // Skip invalid characters from left
            while (left < right &&
                   !Character.isLetterOrDigit(
                       s.charAt(left))) {

                left++;
            }

            // Skip invalid characters from right
            while (left < right &&
                   !Character.isLetterOrDigit(
                       s.charAt(right))) {

                right--;
            }

            // Compare characters ignoring case
            if (Character.toLowerCase(s.charAt(left))
                != Character.toLowerCase(s.charAt(right))) {

                return false;
            }

            left++;
            right--;
        }

        return true;
    }
}
```

### Important methods

| Method | Purpose |
|---|---|
| `charAt()` | Retrieve character |
| `Character.isLetterOrDigit()` | Validate character |
| `Character.toLowerCase()` | Convert to lowercase |

### Complexity

- Time — O(n)
- Space — O(1)
