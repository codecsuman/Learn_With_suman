---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-strings-reverse-string-lc-344-49e5555153",
  "slug": "reverse-string-lc-344",
  "title": "Reverse String — LC 344",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 344,
  "sourceStartLine": 5989,
  "sourceEndLine": 6007,
  "sourceHeading": "Reverse String — LC 344"
}
---
### 3.1 Reverse String — LC 344

Approach: Swap the characters at opposite ends using two pointers.

```java
public void reverseString(char[] s) {

    int l = 0;
    int r = s.length - 1;

    while (l < r) {

        char temp = s[l];
        s[l++] = s[r];
        s[r--] = temp;
    }
}
```

Input: [&#x27;h&#x27;,&#x27;e&#x27;,&#x27;l&#x27;,&#x27;l&#x27;,&#x27;o&#x27;]

Output: [&#x27;o&#x27;,&#x27;l&#x27;,&#x27;l&#x27;,&#x27;e&#x27;,&#x27;h&#x27;]

Time: O(n). Space: O(1).
