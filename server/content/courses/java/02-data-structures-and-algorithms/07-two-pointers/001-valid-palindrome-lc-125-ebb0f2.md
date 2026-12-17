---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-two-pointers-valid-palindrome-lc-125-ebb0f2e43a",
  "slug": "valid-palindrome-lc-125",
  "title": "Valid Palindrome — LC 125",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 125,
  "sourceStartLine": 8513,
  "sourceEndLine": 8557,
  "sourceHeading": "Valid Palindrome — LC 125"
}
---
### 7.2 Valid Palindrome — LC 125

Problem: Determine whether a string reads the same forwards and backwards after ignoring case and non-alphanumeric characters.
Approach
- Start one pointer at the beginning.
- Start another at the end.
- Skip invalid characters.
- Compare the remaining characters.
- Move both pointers inward.

```java
class Solution {

    public boolean isPalindrome(String s) {

        int left = 0;
        int right = s.length() - 1;

        while (left < right) {

            // Skip non-alphanumeric characters
            while (left < right &&
                   !Character.isLetterOrDigit(s.charAt(left))) {

                left++;
            }

            while (left < right &&
                   !Character.isLetterOrDigit(s.charAt(right))) {

                right--;
            }

            // Compare characters without considering case
            if (Character.toLowerCase(s.charAt(left)) !=
                Character.toLowerCase(s.charAt(right))) {

                return false;
            }

            left++;
            right--;
        }

        return true;
    }
}
```

Complexity: O(n) time, O(1) auxiliary space.
