---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-sliding-window-permutation-in-string-lc-567-57963ba230",
  "slug": "permutation-in-string-lc-567",
  "title": "Permutation in String — LC 567",
  "order": 9,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 567,
  "sourceStartLine": 9278,
  "sourceEndLine": 9320,
  "sourceHeading": "Permutation in String — LC 567"
}
---
### 8.9 Permutation in String — LC 567

Determine whether the second string contains a contiguous substring that is a permutation of the first.
Approach
Maintain character frequencies for a fixed-size window.

```java
public boolean checkInclusion(String s1, String s2) {

    int m = s1.length();

    if (m > s2.length()) return false;

    int[] need = new int[26];
    int[] window = new int[26];

    for (int i = 0; i < m; i++) {

        need[s1.charAt(i) - 'a']++;

        window[s2.charAt(i) - 'a']++;
    }

    if (Arrays.equals(need, window)) return true;

    for (int i = m; i < s2.length(); i++) {

        // Incoming character
        window[s2.charAt(i) - 'a']++;

        // Outgoing character
        window[s2.charAt(i - m) - 'a']--;

        if (Arrays.equals(need, window)) {

            return true;
        }
    }

    return false;
}
```

Example: s1 = &quot;ab&quot;, s2 = &quot;eidbaooo&quot;.

The substring &quot;ba&quot; is a permutation of &quot;ab&quot;.

Time: O(n+m) with the fixed alphabet of 26 letters. Space: O(1).
