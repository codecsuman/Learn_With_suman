---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-strings-3-valid-anagram-lc-242",
  "slug": "3-valid-anagram-lc-242",
  "title": "3. Valid Anagram — LC 242",
  "order": 22,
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
## 3. Valid Anagram — LC 242

[Practice on LeetCode](https://leetcode.com/problems/valid-anagram/)

Two strings are anagrams when they contain the same characters with the same frequencies.

```text
Input: s = "anagram"
       t = "nagaram"

Output: true
```

### Optimal approach — Frequency array

```java
public boolean isAnagram(String s, String t) {

    // Different lengths cannot form anagrams
    if (s.length() != t.length()) {
        return false;
    }

    // Store frequency of lowercase English letters
    int[] arr = new int[26];

    for (int i = 0; i < s.length(); i++) {

        arr[s.charAt(i) - 'a']++;
    }

    for (int i = 0; i < t.length(); i++) {

        int index = t.charAt(i) - 'a';

        arr[index]--;

        // Character appears too many times
        if (arr[index] < 0) {
            return false;
        }
    }

    return true;
}
```

### Understanding this line

```java
arr[s.charAt(i) - 'a']++;
```

Suppose the current character is `'c'`.

```text
'c' = 99
'a' = 97

99 - 97 = 2
```

Therefore:

```java
arr[2]++;
```

### Character mapping

| Character | Index |
|---|---:|
| a | 0 |
| b | 1 |
| c | 2 |
| d | 3 |
| z | 25 |

**Time:** O(n)

**Space:** O(1), because the frequency array has a fixed size of 26.
