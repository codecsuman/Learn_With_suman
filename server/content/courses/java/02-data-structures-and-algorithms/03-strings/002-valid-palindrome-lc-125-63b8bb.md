---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-strings-valid-palindrome-lc-125-63b8bb1092",
  "slug": "valid-palindrome-lc-125",
  "title": "Valid Palindrome — LC 125",
  "order": 2,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 125,
  "sourceStartLine": 6008,
  "sourceEndLine": 6041,
  "sourceHeading": "Valid Palindrome — LC 125"
}
---
### 3.2 Valid Palindrome — LC 125

Ignore non-alphanumeric characters and compare characters without considering case.

```java
public boolean isPalindrome(String s) {

    int l = 0;
    int r = s.length() - 1;

    while (l < r) {

        while (l < r &&
               !Character.isLetterOrDigit(s.charAt(l))) {

            l++;
        }

        while (l < r &&
               !Character.isLetterOrDigit(s.charAt(r))) {

            r--;
        }

        if (Character.toLowerCase(s.charAt(l)) !=
            Character.toLowerCase(s.charAt(r))) {

            return false;
        }

        l++;
        r--;
    }

    return true;
}
```

Time: O(n). Space: O(1), under the problem&#x27;s character constraints.
