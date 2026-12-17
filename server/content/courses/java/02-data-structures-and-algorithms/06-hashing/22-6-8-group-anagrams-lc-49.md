---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-hashing-6-8-group-anagrams-lc-49",
  "slug": "6-8-group-anagrams-lc-49",
  "title": "6.8 Group Anagrams — LC 49",
  "order": 22,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Hashing",
  "difficulty": "intermediate"
}
---
## 6.8 Group Anagrams — LC 49

**Difficulty:** Medium

[Practice on LeetCode](https://leetcode.com/problems/group-anagrams/)

### Problem statement

Group strings containing the same characters with the same frequencies.

```text
Input: ["eat","tea","tan","ate","nat","bat"]

Output:
[
  ["eat","tea","ate"],
  ["tan","nat"],
  ["bat"]
]
```

### Approach

Anagrams produce identical strings after sorting their characters.

| Word | Sorted key |
|---|---|
| eat | aet |
| tea | aet |
| ate | aet |
| tan | ant |
| nat | ant |
| bat | abt |

### Java solution

```java
import java.util.*;

class Solution {

    public List<List<String>> groupAnagrams(
            String[] strs) {

        Map<String, List<String>> map = new HashMap<>();

        for (String word : strs) {

            // Convert string into characters
            char[] chars = word.toCharArray();

            // Generate a common key
            Arrays.sort(chars);

            String key = new String(chars);

            // Create a group if it does not exist
            map.putIfAbsent(key, new ArrayList<>());

            // Add original word to its group
            map.get(key).add(word);
        }

        return new ArrayList<>(map.values());
    }
}
```

### Complexity

For `n` strings of maximum length `k`,

- Time — O(n × k log k)
- Space — O(n × k)

### Further optimization

For lowercase English letters, use a frequency array of size `26` and generate an unambiguous frequency key.

This reduces expected time complexity to O(n × k) for non-empty strings.
