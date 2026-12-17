---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-strings-5-isomorphic-strings-lc-205",
  "slug": "5-isomorphic-strings-lc-205",
  "title": "5. Isomorphic Strings — LC 205",
  "order": 24,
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
## 5. Isomorphic Strings — LC 205

[Practice on LeetCode](https://leetcode.com/problems/isomorphic-strings/)

Two strings are isomorphic if each character maps consistently to exactly one character, and different characters cannot share a destination.

```text
Input: "egg", "add"
Output: true

e → a
g → d
```

```java
public boolean isIsomorphic(String s, String t) {

    if (s.length() != t.length()) {
        return false;
    }

    int[] first = new int[128];
    int[] second = new int[128];

    for (int i = 0; i < s.length(); i++) {

        char a = s.charAt(i);
        char b = t.charAt(i);

        // Compare previous occurrence positions
        if (first[a] != second[b]) {
            return false;
        }

        first[a] = i + 1;
        second[b] = i + 1;
    }

    return true;
}
```

`i + 1` distinguishes the first position from the initial zero value.

**Time:** O(n)

**Space:** O(1) for ASCII input.
