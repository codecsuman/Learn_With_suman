---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-recursion-and-backt-palindrome-partitioning-lc-131-23fe8dee84",
  "slug": "palindrome-partitioning-lc-131",
  "title": "Palindrome Partitioning — LC 131",
  "order": 13,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 131,
  "sourceStartLine": 12573,
  "sourceEndLine": 12609,
  "sourceHeading": "Palindrome Partitioning — LC 131"
}
---
### 12.11 Palindrome Partitioning — LC 131

At every starting index, try every possible ending index. Continue recursion only when the selected substring is a palindrome.
void partition(String s, int start,
               List&lt;String&gt; path,

```java
               List<List<String>> ans) {

    if (start == s.length()) {

        ans.add(new ArrayList<>(path));
        return;
    }

    for (int end = start; end < s.length(); end++) {

        if (!isPalindrome(s, start, end)) continue;

        path.add(s.substring(start, end + 1));

        partition(s, end + 1, path, ans);

        path.remove(path.size() - 1);
    }
}

boolean isPalindrome(String s, int l, int r) {

    while (l < r) {

        if (s.charAt(l++) != s.charAt(r--))
            return false;
    }

    return true;
}
```

For &quot;aab&quot;: [[&quot;a&quot;,&quot;a&quot;,&quot;b&quot;],[&quot;aa&quot;,&quot;b&quot;]].

Exponential worst-case time; auxiliary recursion depth O(n).
