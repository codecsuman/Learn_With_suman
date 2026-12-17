---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-stack-and-queue-evaluate-reverse-polish-notation-lc-150-3164ca3be6",
  "slug": "evaluate-reverse-polish-notation-lc-150",
  "title": "Evaluate Reverse Polish Notation — LC 150",
  "order": 13,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 150,
  "sourceStartLine": 11995,
  "sourceEndLine": 12027,
  "sourceHeading": "Evaluate Reverse Polish Notation — LC 150"
}
---
### 11.15 Evaluate Reverse Polish Notation — LC 150

When an operator appears, pop the right operand first, then the left operand.

```java
public int evalRPN(String[] tokens) {

    Deque<Integer> stack = new ArrayDeque<>();

    for (String token : tokens) {

        if (token.equals("+") || token.equals("-") ||
            token.equals("*") || token.equals("/")) {

            int b = stack.pop();
            int a = stack.pop();

            int result = switch (token) {

                case "+" -> a + b;
                case "-" -> a - b;
                case "*" -> a * b;
                default -> a / b;
            };

            stack.push(result);

        } else {

            stack.push(Integer.parseInt(token));
        }
    }

    return stack.pop();
}
```

Time: O(n), treating bounded-size token operations as constant. Space: O(n).
