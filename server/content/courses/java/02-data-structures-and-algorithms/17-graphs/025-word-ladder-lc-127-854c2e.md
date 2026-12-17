---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-graphs-word-ladder-lc-127-854c2ec3eb",
  "slug": "word-ladder-lc-127",
  "title": "Word Ladder — LC 127",
  "order": 25,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 127,
  "sourceStartLine": 14779,
  "sourceEndLine": 14836,
  "sourceHeading": "Word Ladder — LC 127"
}
---
### 17.23 Word Ladder — LC 127

Use BFS over an implicit graph of words.

Two words are neighbors when exactly one character differs.
public int ladderLength(String beginWord, String endWord,

```java
                        List<String> wordList) {

    if (beginWord.equals(endWord)) return 1;

    Set<String> dict = new HashSet<>(wordList);

    if (!dict.contains(endWord)) return 0;

    Queue<String> q = new ArrayDeque<>();

    q.offer(beginWord);
    dict.remove(beginWord);

    int level = 1;

    while (!q.isEmpty()) {

        int size = q.size();

        while (size-- > 0) {

            String word = q.poll();

            if (word.equals(endWord)) return level;

            char[] chars = word.toCharArray();

            for (int i = 0; i < chars.length; i++) {

                char old = chars[i];

                for (char c = 'a'; c <= 'z'; c++) {

                    chars[i] = c;

                    String next = new String(chars);

                    if (dict.remove(next)) {

                        q.offer(next);
                    }
                }

                chars[i] = old;
            }
        }

        level++;
    }

    return 0;
}
```

For n words of length L, the implementation takes O(n × 26 × L²) expected time, including string construction and hashing.
