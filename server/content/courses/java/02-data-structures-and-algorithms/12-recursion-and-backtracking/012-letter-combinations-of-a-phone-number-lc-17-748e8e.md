---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-recursion-and-backt-letter-combinations-of-a-phone-number-lc-17-748e8edf59",
  "slug": "letter-combinations-of-a-phone-number-lc-17",
  "title": "Letter Combinations of a Phone Number — LC 17",
  "order": 12,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 17,
  "sourceStartLine": 12544,
  "sourceEndLine": 12572,
  "sourceHeading": "Letter Combinations of a Phone Number — LC 17"
}
---
### 12.10 Letter Combinations of a Phone Number — LC 17


```java
String[] keys = {
    "", "", "abc", "def", "ghi",
    "jkl", "mno", "pqrs", "tuv", "wxyz"
};

void phone(String digits, int i,
           StringBuilder path, List<String> ans) {

    if (i == digits.length()) {

        ans.add(path.toString());
        return;
    }

    for (char c : keys[digits.charAt(i) - '0'].toCharArray()) {

        path.append(c);

        phone(digits, i + 1, path, ans);

        path.deleteCharAt(path.length() - 1);
    }
}
```

Return an empty list for empty input before invoking the helper.

For &quot;23&quot;: ad, ae, af, bd, be, bf, cd, ce, cf.

Worst-case time: O(n × 4ⁿ), including creation of results.
