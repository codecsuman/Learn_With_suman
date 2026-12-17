---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-hashing-group-anagrams-lc-49-56bde8db63",
  "slug": "group-anagrams-lc-49",
  "title": "Group Anagrams — LC 49",
  "order": 7,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 49,
  "sourceStartLine": 8047,
  "sourceEndLine": 8074,
  "sourceHeading": "Group Anagrams — LC 49"
}
---
### 6.7 Group Anagrams — LC 49

The sorted-key approach was explained in Module 3.
Frequency-key approach

```java
public List<List<String>> groupAnagrams(String[] strs) {

    Map<String, List<String>> map = new HashMap<>();

    for (String word : strs) {

        int[] count = new int[26];

        for (int i = 0; i < word.length(); i++) {

            count[word.charAt(i) - 'a']++;
        }

        String key = Arrays.toString(count);

        map.computeIfAbsent(
            key, k -> new ArrayList<>()
        ).add(word);
    }

    return new ArrayList<>(map.values());
}
```

Time: Expected O(total characters + number of words) for a fixed alphabet and fixed-width counts.

Auxiliary space: O(number of words) plus stored keys and group structures.
