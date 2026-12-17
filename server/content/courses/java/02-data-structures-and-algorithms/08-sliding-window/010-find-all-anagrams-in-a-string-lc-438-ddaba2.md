---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-sliding-window-find-all-anagrams-in-a-string-lc-438-ddaba27534",
  "slug": "find-all-anagrams-in-a-string-lc-438",
  "title": "Find All Anagrams in a String — LC 438",
  "order": 10,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 438,
  "sourceStartLine": 9321,
  "sourceEndLine": 9361,
  "sourceHeading": "Find All Anagrams in a String — LC 438"
}
---
### 8.10 Find All Anagrams in a String — LC 438

This extends the previous problem: instead of returning a boolean, return the starting indices of every matching window.

```java
public List<Integer> findAnagrams(String s, String p) {

    List<Integer> ans = new ArrayList<>();

    int m = p.length();

    if (m > s.length()) return ans;

    int[] need = new int[26];
    int[] window = new int[26];

    for (int i = 0; i < m; i++) {

        need[p.charAt(i) - 'a']++;
    }

    for (int right = 0; right < s.length(); right++) {

        window[s.charAt(right) - 'a']++;

        if (right >= m) {

            window[s.charAt(right - m) - 'a']--;
        }

        if (right >= m - 1 &&
            Arrays.equals(need, window)) {

            ans.add(right - m + 1);
        }
    }

    return ans;
}
```

Input: &quot;cbaebabacd&quot;, pattern &quot;abc&quot;.

Output: [0,6].

Time: O(n+m). Auxiliary space: O(1).
