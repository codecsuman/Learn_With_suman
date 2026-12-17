---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-strings-8-group-anagrams-lc-49",
  "slug": "8-group-anagrams-lc-49",
  "title": "8. Group Anagrams — LC 49",
  "order": 27,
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
## 8. Group Anagrams — LC 49

[Practice on LeetCode](https://leetcode.com/problems/group-anagrams/)

```text
Input: ["eat","tea","tan","ate","nat","bat"]

Output:
[
  ["eat","tea","ate"],
  ["tan","nat"],
  ["bat"]
]
```

### Approach — HashMap and frequency signature

Anagrams produce identical character frequency arrays.

```java
public List<List<String>> groupAnagrams(String[] strs) {

    Map<String, List<String>> map = new HashMap<>();

    for (String word : strs) {

        int[] count = new int[26];

        for (int i = 0; i < word.length(); i++) {
            count[word.charAt(i) - 'a']++;
        }

        // Use frequency array as a unique key
        String key = Arrays.toString(count);

        map.computeIfAbsent(
            key,
            k -> new ArrayList<>()
        ).add(word);
    }

    return new ArrayList<>(map.values());
}
```

**Time:** O(n × (k + 26)) expected, where `k` is the maximum word length under the usual fixed-width integer model.

**Space:** O(n × (k + 26)) as a conservative bound including grouped data and keys.
