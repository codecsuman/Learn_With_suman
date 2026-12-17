---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-strings-group-anagrams-lc-49-1eaa21c1a7",
  "slug": "group-anagrams-lc-49",
  "title": "Group Anagrams — LC 49",
  "order": 8,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 49,
  "sourceStartLine": 6210,
  "sourceEndLine": 6244,
  "sourceHeading": "Group Anagrams — LC 49"
}
---
### 3.8 Group Anagrams — LC 49

Approach: Sorted strings act as identical keys for anagrams.

```java
public List<List<String>> groupAnagrams(String[] strs) {

    Map<String, List<String>> map = new HashMap<>();

    for (String word : strs) {

        char[] chars = word.toCharArray();

        Arrays.sort(chars);

        String key = new String(chars);

        map.computeIfAbsent(
            key, k -> new ArrayList<>()
        ).add(word);
    }

    return new ArrayList<>(map.values());
}
```


### Example:

eat → aet
tea → aet
ate → aet

tan → ant
nat → ant

### Result:

[[eat, tea, ate], [tan, nat], [bat]]
Group order can vary.

Time: O(n × k log k) average, where k is maximum word length.

A frequency-based key can avoid sorting and reduce the expected running time to O(n × k) for a fixed alphabet.
