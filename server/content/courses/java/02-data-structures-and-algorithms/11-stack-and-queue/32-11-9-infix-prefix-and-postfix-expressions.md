---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-stack-and-queue-11-9-infix-prefix-and-postfix-expressions",
  "slug": "11-9-infix-prefix-and-postfix-expressions",
  "title": "11.9 Infix, Prefix and Postfix Expressions",
  "order": 32,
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
## 11.9 Infix, Prefix and Postfix Expressions

| Expression type | Example |
|---|---|
| Infix | `(A + B) * C` |
| Prefix | `* + A B C` |
| Postfix | `A B + C *` |

### Postfix evaluation

```text
Expression: 2 3 + 4 *
```

| Token | Stack |
|---|---|
| 2 | [2] |
| 3 | [2,3] |
| + | [5] |
| 4 | [5,4] |
| * | [20] |

Answer: `20`

### Topics to learn

- Operator precedence
- Associativity
- Infix to postfix
- Infix to prefix
- Postfix evaluation
- Prefix evaluation
- Parentheses handling
