---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-strings-roman-to-integer-lc-13-0a4d458cab",
  "slug": "roman-to-integer-lc-13",
  "title": "Roman to Integer — LC 13",
  "order": 6,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 13,
  "sourceStartLine": 6151,
  "sourceEndLine": 6186,
  "sourceHeading": "Roman to Integer — LC 13"
}
---
### 3.6 Roman to Integer — LC 13

Roman numerals use subtraction when a smaller symbol precedes a larger one.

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

    int ans = 0;

    for (int i = 0; i < s.length(); i++) {

        int value = map.get(s.charAt(i));

        if (i + 1 < s.length() &&
            value < map.get(s.charAt(i + 1))) {

            ans -= value;

        } else {

            ans += value;
        }
    }

    return ans;
}
```

Example: &quot;MCMXCIV&quot; = 1994.

Time: O(n). Space: O(1).
