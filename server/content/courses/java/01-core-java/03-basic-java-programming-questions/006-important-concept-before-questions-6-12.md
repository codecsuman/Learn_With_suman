---
{
  "schemaVersion": 1,
  "id": "java-core-java-basic-java-programming-questions-important-concept-before-questions-6-12",
  "slug": "important-concept-before-questions-6-12",
  "title": "Important Concept Before Questions 6–12",
  "order": 6,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Programming Questions"
  ],
  "role": "lesson",
  "topicGroup": "Basic Java Programming Questions",
  "difficulty": "beginner"
}
---
## Important Concept Before Questions 6–12

### How to Extract Digits from a Number

This is one of the most important concepts in basic Java programming.

Suppose,

```java
int num = 1234;
```

#### Operation 1 – Extract Last Digit

```java
int digit = num % 10;
```

```text
1234 % 10 = 4
```

#### Operation 2 – Remove Last Digit

```java
num = num / 10;
```

```text
1234 / 10 = 123
```

Java integer division removes the fractional part.

#### Operation 3 – Repeat Until Zero

```java
while (num > 0) {

    int digit = num % 10;

    System.out.println(digit);

    num = num / 10;
}
```

#### Dry Run

| num | num % 10 | num / 10 |
|---|---|---|
| 1234 | 4 | 123 |
| 123 | 3 | 12 |
| 12 | 2 | 1 |
| 1 | 1 | 0 |

**Output**

```text
4
3
2
1
```

#### Remember These Three Statements

```java
int digit = num % 10;     // Extract last digit

num = num / 10;           // Remove last digit

reverse = reverse * 10 + digit;  // Append digit
```

These operations are used in Armstrong, palindrome, reverse number, sum of digits, count digits and strong number problems.
