---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-strings-isomorphic-strings-lc-205-ae7288fc93",
  "slug": "isomorphic-strings-lc-205",
  "title": "Isomorphic Strings — LC 205",
  "order": 5,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 205,
  "sourceStartLine": 6116,
  "sourceEndLine": 6150,
  "sourceHeading": "Isomorphic Strings — LC 205"
}
---
### 3.5 Isomorphic Strings — LC 205

Characters must map consistently and one-to-one between the two strings.

```java
public boolean isIsomorphic(String s, String t) {

    if (s.length() != t.length()) return false;

    Map<Character, Character> map1 = new HashMap<>();
    Map<Character, Character> map2 = new HashMap<>();

    for (int i = 0; i < s.length(); i++) {

        char a = s.charAt(i);
        char b = t.charAt(i);

        if (map1.containsKey(a) && map1.get(a) != b) {

            return false;
        }

        if (map2.containsKey(b) && map2.get(b) != a) {

            return false;
        }

        map1.put(a, b);
        map2.put(b, a);
    }

    return true;
}
```

&quot;egg&quot; and &quot;add&quot; are isomorphic.

&quot;foo&quot; and &quot;bar&quot; are not, because the two occurrences of o map to different characters.

Time: O(n) average. Space: O(k), where k is the number of distinct characters.
