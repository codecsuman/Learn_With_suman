---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-recursion-and-backt-word-break-ii-lc-140-21ca363b05",
  "slug": "word-break-ii-lc-140",
  "title": "Word Break II — LC 140",
  "order": 18,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 140,
  "sourceStartLine": 12734,
  "sourceEndLine": 12780,
  "sourceHeading": "Word Break II — LC 140"
}
---
### 12.16 Word Break II — LC 140

Try every dictionary word that matches the current prefix. Recursively solve the remaining suffix. Memoize the list of possible sentences for each starting index.
List&lt;String&gt; sentences(String s, int start,
                       Set&lt;String&gt; dictionary,

```java
                       Map<Integer, List<String>> memo) {

    if (memo.containsKey(start))
        return memo.get(start);

    List<String> ans = new ArrayList<>();

    if (start == s.length()) {

        ans.add("");

    } else {

        for (int end = start + 1; end <= s.length(); end++) {

            String word = s.substring(start, end);

            if (!dictionary.contains(word)) continue;

            for (String tail :
                    sentences(s, end, dictionary, memo)) {

                ans.add(word + (tail.isEmpty() ? "" : " " + tail));
            }
        }
    }

    memo.put(start, ans);

    return ans;
}
```

The result can contain exponentially many sentences, even with memoization.
Backtracking pattern summary

| Problem | Choice | Undo |
| --- | --- | --- |
| Subsets | Include or skip element | Remove chosen element |
| Permutations | Choose unused index | Mark unused |
| Combination Sum | Choose valid candidate | Remove candidate |
| Parentheses | Add valid bracket | Delete last bracket |
| Word Search | Visit neighbor | Restore cell |
| Rat in a Maze | Move to open cell | Unmark visited |
| N-Queens | Place queen | Remove queen |
| Sudoku | Place digit | Reset cell |
| Word Break II | Choose dictionary prefix | Explore another prefix |
