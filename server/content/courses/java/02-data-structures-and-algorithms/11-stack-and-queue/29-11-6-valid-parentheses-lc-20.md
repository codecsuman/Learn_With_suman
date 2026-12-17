---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-stack-and-queue-11-6-valid-parentheses-lc-20",
  "slug": "11-6-valid-parentheses-lc-20",
  "title": "11.6 Valid Parentheses — LC 20",
  "order": 29,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Stack and Queue",
  "difficulty": "intermediate"
}
---
## 11.6 Valid Parentheses — LC 20

```java
import java.util.*;

class Solution {

    public boolean isValid(String s) {

        Deque<Character> stack = new ArrayDeque<>();

        for (char ch : s.toCharArray()) {

            if (ch == '(') {

                stack.push(')');

            } else if (ch == '{') {

                stack.push('}');

            } else if (ch == '[') {

                stack.push(']');

            } else {

                if (stack.isEmpty() || stack.pop() != ch) {

                    return false;
                }
            }
        }

        return stack.isEmpty();
    }
}
```

Time O(n), space O(n).
