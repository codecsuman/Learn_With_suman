---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-dynamic-programming-palindrome-partitioning-ii-lc-132-4057db5874",
  "slug": "palindrome-partitioning-ii-lc-132",
  "title": "Palindrome Partitioning II — LC 132",
  "order": 36,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "Advanced DP",
  "leetcode": 132,
  "sourceStartLine": 15880,
  "sourceEndLine": 15913,
  "sourceHeading": "Palindrome Partitioning II — LC 132"
}
---
### 18.35 Palindrome Partitioning II — LC 132

Find the minimum cuts that partition a string into palindromes.

Precompute pal[i][j] and then compute minimum parts/cuts.

```java
public int minCut(String s) {

    int n = s.length();

    if (n == 0) return 0;

    boolean[][] pal = new boolean[n][n];

    int[] cuts = new int[n];

    for (int end = 0; end < n; end++) {

        cuts[end] = end;

        for (int start = 0; start <= end; start++) {

            if (s.charAt(start) == s.charAt(end) &&
                (end-start <= 1 || pal[start+1][end-1])) {

                pal[start][end] = true;

                cuts[end] = start == 0 ? 0 :
                    Math.min(cuts[end], cuts[start-1]+1);
            }
        }
    }

    return cuts[n-1];
}
```

Time: O(n²). Space: O(n²).
