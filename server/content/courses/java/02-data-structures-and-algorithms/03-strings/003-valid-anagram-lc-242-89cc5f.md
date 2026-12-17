---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-strings-valid-anagram-lc-242-89cc5f6795",
  "slug": "valid-anagram-lc-242",
  "title": "Valid Anagram — LC 242",
  "order": 3,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 242,
  "sourceStartLine": 6042,
  "sourceEndLine": 6088,
  "sourceHeading": "Valid Anagram — LC 242"
}
---
### 3.3 Valid Anagram — LC 242

Two strings are anagrams if they contain exactly the same characters with the same frequencies.
Optimal solution for lowercase English letters

```java
public boolean isAnagram(String s, String t) {

    if (s.length() != t.length()) {

        return false;
    }

    int[] count = new int[26];

    // Count characters of first string
    for (int i = 0; i < s.length(); i++) {

        count[s.charAt(i) - 'a']++;
    }

    // Subtract characters of second string
    for (int i = 0; i < t.length(); i++) {

        count[t.charAt(i) - 'a']--;

        if (count[t.charAt(i) - 'a'] < 0) {

            return false;
        }
    }

    return true;
}
```

Why subtract &#x27;a&#x27;?

| Character | Expression | Index |
| --- | --- | --- |
| a | &#x27;a&#x27; - &#x27;a&#x27; | 0 |
| b | &#x27;b&#x27; - &#x27;a&#x27; | 1 |
| c | &#x27;c&#x27; - &#x27;a&#x27; | 2 |
| z | &#x27;z&#x27; - &#x27;a&#x27; | 25 |


### For &quot;aab&quot; and &quot;aba&quot;:

Count first string: a = 2, b = 1
Subtract a:         a = 1, b = 1
Subtract b:         a = 1, b = 0
Subtract a:         a = 0, b = 0
Both strings are anagrams.

Time: O(n). Space: O(1).

For an unrestricted alphabet, use a frequency map or an appropriately sized character representation.
