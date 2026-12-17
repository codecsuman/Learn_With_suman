---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-stack-and-queue-infix-prefix-and-postfix-expressions-5ba660fc70",
  "slug": "infix-prefix-and-postfix-expressions",
  "title": "Infix, prefix and postfix expressions",
  "order": 18,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 12227,
  "sourceEndLine": 12248,
  "sourceHeading": "Infix, Prefix and Postfix Expressions"
}
---
### 11.20 Infix, Prefix and Postfix Expressions


| Format | Expression |
| --- | --- |
| Infix | A + B * C |
| Prefix | + A * B C |
| Postfix | A B C * + |

Infix to postfix algorithm
Use a stack of operators.

### 1. Append operands directly.


### 2. Push opening parentheses.


### 3. For a closing parenthesis, pop until the opening parenthesis.


### 4. For an operator, pop operators with higher precedence, or equal precedence for a left-associative operator.


### 5. Push the new operator.


### 6. Pop remaining operators.

Operator precedence

| Operator | Precedence |
| --- | --- |
| Parentheses | Highest grouping |
| Exponentiation (in mathematical expression syntax) | High |
| Multiplication and division | Medium |
| Addition and subtraction | Low |

Exponentiation is conventionally right-associative. In Java itself, ^ means XOR, not exponentiation.

Prefix expressions can be evaluated from right to left using a stack. Postfix expressions are evaluated from left to right, as demonstrated by LC 150.
