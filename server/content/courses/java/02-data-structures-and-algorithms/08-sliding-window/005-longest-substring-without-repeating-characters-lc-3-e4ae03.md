---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-sliding-window-longest-substring-without-repeating-character-e4ae03b4ed",
  "slug": "longest-substring-without-repeating-characters-lc-3",
  "title": "Longest Substring Without Repeating Characters — LC 3",
  "order": 5,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 3,
  "sourceStartLine": 9117,
  "sourceEndLine": 9159,
  "sourceHeading": "Longest Substring Without Repeating Characters — LC 3"
}
---
### 8.5 Longest Substring Without Repeating Characters — LC 3

Very important
Find the length of the longest substring containing no repeated characters.

```java
public int lengthOfLongestSubstring(String s) {

    Map<Character, Integer> map = new HashMap<>();

    int left = 0;
    int max = 0;

    for (int right = 0; right < s.length(); right++) {

        char ch = s.charAt(right);

        if (map.containsKey(ch)) {

            // Never move left pointer backward
            left = Math.max(left, map.get(ch) + 1);
        }

        map.put(ch, right);

        max = Math.max(max, right - left + 1);
    }

    return max;
}
```


### Dry run

Input: &quot;abcabcbb&quot;.

| Right character | Left index | Current window | Maximum |
| --- | --- | --- | --- |
| a | 0 | abc&#x27;s first character: a | 1 |
| b | 0 | ab | 2 |
| c | 0 | abc | 3 |
| a | 1 | bca | 3 |
| b | 2 | cab | 3 |
| c | 3 | abc | 3 |
| b | 5 | cb | 3 |
| b | 7 | b | 3 |

Answer: 3.
Why use Math.max()?
For &quot;abba&quot;, the previously seen a is outside the current window when the last a is processed. Without Math.max(), the left pointer could incorrectly move backward.

Time: O(n) average. Space: O(min(n, alphabet size)).
