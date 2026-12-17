---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-strings-longest-common-prefix-lc-14-89195f2d86",
  "slug": "longest-common-prefix-lc-14",
  "title": "Longest Common Prefix — LC 14",
  "order": 4,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 14,
  "sourceStartLine": 6089,
  "sourceEndLine": 6115,
  "sourceHeading": "Longest Common Prefix — LC 14"
}
---
### 3.4 Longest Common Prefix — LC 14

Compare characters across all strings until a mismatch occurs.

```java
public String longestCommonPrefix(String[] strs) {

    if (strs.length == 0) return "";

    for (int i = 0; i < strs[0].length(); i++) {

        char ch = strs[0].charAt(i);

        for (int j = 1; j < strs.length; j++) {

            if (i >= strs[j].length() ||
                strs[j].charAt(i) != ch) {

                return strs[0].substring(0, i);
            }
        }
    }

    return strs[0];
}
```

Input: [&quot;flower&quot;,&quot;flow&quot;,&quot;flight&quot;]

Output: &quot;fl&quot;

Time: O(n × m) upper bound for n strings and reference length m. Space: O(1), excluding output.
