---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-sliding-window-longest-repeating-character-replacement-lc-42-960cafef77",
  "slug": "longest-repeating-character-replacement-lc-424",
  "title": "Longest Repeating Character Replacement — LC 424",
  "order": 6,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 424,
  "sourceStartLine": 9160,
  "sourceEndLine": 9203,
  "sourceHeading": "Longest Repeating Character Replacement — LC 424"
}
---
### 8.6 Longest Repeating Character Replacement — LC 424

Find the longest substring that can be made of one repeated character by replacing at most k characters.
Important formula

```text
\[
replacements=windowLength-maxFrequency
\]
```

If replacements exceed k, shrink the window.

```java
public int characterReplacement(String s, int k) {

    int[] count = new int[26];

    int left = 0;
    int maxFreq = 0;
    int ans = 0;

    for (int right = 0; right < s.length(); right++) {

        int index = s.charAt(right) - 'A';

        count[index]++;

        maxFreq = Math.max(maxFreq, count[index]);

        while (right - left + 1 - maxFreq > k) {

            count[s.charAt(left) - 'A']--;

            left++;
        }

        ans = Math.max(ans, right - left + 1);
    }

    return ans;
}
```

Example: &quot;AABABBA&quot;, k = 1.

Substring &quot;AABA&quot; contains 3 occurrences of A and 1 B. Replacing B with A produces &quot;AAAA&quot;.

Answer: 4.

The optimized maxFreq is allowed to remain a historical maximum rather than being recalculated every time the window shrinks. This is sufficient for the maximum-length calculation, although the current window may temporarily not represent a genuinely valid candidate.

Time: O(n). Space: O(1), using the fixed uppercase alphabet.
