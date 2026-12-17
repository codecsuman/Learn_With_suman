---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-strings-first-unique-character-in-a-string-lc-387-1e07c7871e",
  "slug": "first-unique-character-in-a-string-lc-387",
  "title": "First Unique Character in a String — LC 387",
  "order": 7,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 387,
  "sourceStartLine": 6187,
  "sourceEndLine": 6209,
  "sourceHeading": "First Unique Character in a String — LC 387"
}
---
### 3.7 First Unique Character in a String — LC 387


```java
public int firstUniqChar(String s) {

    int[] count = new int[26];

    for (char ch : s.toCharArray()) {

        count[ch - 'a']++;
    }

    for (int i = 0; i < s.length(); i++) {

        if (count[s.charAt(i) - 'a'] == 1) {

            return i;
        }
    }

    return -1;
}
```

For &quot;leetcode&quot;, output is 0.

Time: O(n). The frequency array uses O(1) space, although toCharArray() creates an O(n) temporary array. A charAt() loop avoids that allocation.
