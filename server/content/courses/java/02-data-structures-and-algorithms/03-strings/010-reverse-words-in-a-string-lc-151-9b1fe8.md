---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-strings-reverse-words-in-a-string-lc-151-9b1fe8915e",
  "slug": "reverse-words-in-a-string-lc-151",
  "title": "Reverse Words in a String — LC 151",
  "order": 10,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 151,
  "sourceStartLine": 6286,
  "sourceEndLine": 6309,
  "sourceHeading": "Reverse Words in a String — LC 151"
}
---
### 3.10 Reverse Words in a String — LC 151


```java
public String reverseWords(String s) {

    String[] words = s.trim().split("\\s+");

    StringBuilder ans = new StringBuilder();

    for (int i = words.length - 1; i >= 0; i--) {

        if (ans.length() > 0) {

            ans.append(" ");
        }

        ans.append(words[i]);
    }

    return ans.toString();
}
```

Input: &quot;  hello   Java world  &quot;

Output: &quot;world Java hello&quot;

Time: O(n) for the problem&#x27;s ordinary space-separated input. Auxiliary space: O(n).
