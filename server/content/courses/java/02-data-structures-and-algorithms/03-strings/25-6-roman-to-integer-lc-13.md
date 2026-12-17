---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-strings-6-roman-to-integer-lc-13",
  "slug": "6-roman-to-integer-lc-13",
  "title": "6. Roman to Integer — LC 13",
  "order": 25,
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
## 6. Roman to Integer — LC 13

[Practice on LeetCode](https://leetcode.com/problems/roman-to-integer/)

### Roman numeral values

| Symbol | Value |
|---|---:|
| I | 1 |
| V | 5 |
| X | 10 |
| L | 50 |
| C | 100 |
| D | 500 |
| M | 1000 |

```text
Input: "MCMXCIV"
Output: 1994
```

```java
public int romanToInt(String s) {

    Map<Character, Integer> map = Map.of(
        'I', 1,
        'V', 5,
        'X', 10,
        'L', 50,
        'C', 100,
        'D', 500,
        'M', 1000
    );

    int result = 0;

    for (int i = 0; i < s.length(); i++) {

        int current = map.get(s.charAt(i));

        if (i + 1 < s.length() &&
            current < map.get(s.charAt(i + 1))) {

            result -= current;

        } else {

            result += current;
        }
    }

    return result;
}
```

Example:

```text
M  = 1000
CM = 900
XC = 90
IV = 4

Total = 1994
```

**Time:** O(n)

**Space:** O(1)
