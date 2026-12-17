---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-stack-and-queue-valid-parentheses-lc-20-e44614a450",
  "slug": "valid-parentheses-lc-20",
  "title": "Valid Parentheses — LC 20",
  "order": 7,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 20,
  "sourceStartLine": 11784,
  "sourceEndLine": 11802,
  "sourceHeading": "Valid Parentheses — LC 20"
}
---
### 11.8 Valid Parentheses — LC 20


```java
public boolean isValid(String s) {

    Deque<Character> stack = new ArrayDeque<>();

    for (char c : s.toCharArray()) {

        if (c == '(') stack.push(')');
        else if (c == '[') stack.push(']');
        else if (c == '{') stack.push('}');
        else if (stack.isEmpty() || stack.pop() != c)
            return false;
    }

    return stack.isEmpty();
}
```

Push expected closing brackets. When a closing bracket arrives, it must match the top.

Time: O(n). Space: O(n).
