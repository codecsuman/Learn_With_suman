---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-recursion-and-backt-generate-parentheses-lc-22-5bd24c594f",
  "slug": "generate-parentheses-lc-22",
  "title": "Generate Parentheses — LC 22",
  "order": 11,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 22,
  "sourceStartLine": 12504,
  "sourceEndLine": 12543,
  "sourceHeading": "Generate Parentheses — LC 22"
}
---
### 12.9 Generate Parentheses — LC 22

A valid arrangement must never contain more closing parentheses than opening parentheses at any prefix.

```java
public List<String> generateParenthesis(int n) {

    List<String> ans = new ArrayList<>();

    generate(n, 0, 0, new StringBuilder(), ans);

    return ans;
}

private void generate(int n, int open, int close,
                      StringBuilder path, List<String> ans) {

    if (path.length() == 2 * n) {

        ans.add(path.toString());

        return;
    }

    if (open < n) {

        path.append('(');

        generate(n, open + 1, close, path, ans);

        path.deleteCharAt(path.length() - 1);
    }

    if (close < open) {

        path.append(')');

        generate(n, open, close + 1, path, ans);

        path.deleteCharAt(path.length() - 1);
    }
}
```

For n = 3, there are five valid strings. Complexity is O(n × Cₙ), where Cₙ is the nth Catalan number.
