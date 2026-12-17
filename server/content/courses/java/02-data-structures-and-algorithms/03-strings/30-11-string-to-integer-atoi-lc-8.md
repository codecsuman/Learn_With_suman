---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-strings-11-string-to-integer-atoi-lc-8",
  "slug": "11-string-to-integer-atoi-lc-8",
  "title": "11. String to Integer (atoi) — LC 8",
  "order": 30,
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
## 11. String to Integer (atoi) — LC 8

[Practice on LeetCode](https://leetcode.com/problems/string-to-integer-atoi/)

```text
Input: "   -42"
Output: -42

Input: "4193 with words"
Output: 4193
```

### Steps

1. Ignore leading spaces.
2. Read the optional sign.
3. Read consecutive digits.
4. Prevent overflow.
5. Return the signed result.

```java
public int myAtoi(String s) {

    int i = 0;
    int sign = 1;
    int result = 0;

    // Skip leading spaces
    while (i < s.length() && s.charAt(i) == ' ') {
        i++;
    }

    // Read sign
    if (i < s.length() &&
        (s.charAt(i) == '-' || s.charAt(i) == '+')) {

        sign = s.charAt(i) == '-' ? -1 : 1;

        i++;
    }

    // Read digits
    while (i < s.length() &&
           s.charAt(i) >= '0' &&
           s.charAt(i) <= '9') {

        int digit = s.charAt(i) - '0';

        // Check overflow before multiplication
        if (result > (Integer.MAX_VALUE - digit) / 10) {

            return sign == 1
                ? Integer.MAX_VALUE
                : Integer.MIN_VALUE;
        }

        result = result * 10 + digit;

        i++;
    }

    return result * sign;
}
```

**Time:** O(n)

**Space:** O(1)
