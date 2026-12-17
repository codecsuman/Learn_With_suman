---
{
  "schemaVersion": 1,
  "id": "java-core-java-pattern-programming-alphabet-patterns",
  "slug": "alphabet-patterns",
  "title": "14. Alphabet Patterns",
  "order": 14,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Pattern Programming"
  ],
  "role": "lesson",
  "topicGroup": "Pattern Programming",
  "difficulty": "beginner"
}
---
## 14. Alphabet Patterns

Alphabet patterns use Java's `char` data type and character arithmetic.

### Understanding character arithmetic

```java
char ch = 'A';

System.out.println(ch);
System.out.println((char) (ch + 1));
System.out.println((char) (ch + 2));
```

#### Output

```text
A
B
C
```

Java characters use UTF-16 code units. English uppercase letters have consecutive numeric values.

| Character | Numeric value |
|---|---:|
| A | 65 |
| B | 66 |
| C | 67 |
| D | 68 |
| E | 69 |
| Z | 90 |
| a | 97 |
| z | 122 |

### Why use type casting?

```java
System.out.println('A' + 1);
```

Output

```text
66
```

Java promotes `char` to `int` during arithmetic operations.

```java
System.out.println((char) ('A' + 1));
```

Output

```text
B
```

---

### 14.1 Increasing Alphabet Triangle

#### Output

```text
A
AB
ABC
ABCD
ABCDE
```

#### Java code

```java
int n = 5;

for (int i = 1; i <= n; i++) {

    for (int j = 1; j <= i; j++) {

        char ch = (char) ('A' + j - 1);

        System.out.print(ch);
    }

    System.out.println();
}
```

#### Dry run

| j | Calculation | Character |
|---:|---|---|
| 1 | 65 + 1 − 1 | A |
| 2 | 65 + 2 − 1 | B |
| 3 | 65 + 3 − 1 | C |
| 4 | 65 + 4 − 1 | D |
| 5 | 65 + 5 − 1 | E |

---

### 14.2 Repeated Alphabet Triangle

#### Output

```text
A
BB
CCC
DDDD
EEEEE
```

#### Java code

```java
int n = 5;

for (int i = 1; i <= n; i++) {

    char ch = (char) ('A' + i - 1);

    for (int j = 1; j <= i; j++) {
        System.out.print(ch);
    }

    System.out.println();
}
```

#### Logic

Use the row number to determine the alphabet.

---

### 14.3 Inverted Alphabet Triangle

#### Output

```text
ABCDE
ABCD
ABC
AB
A
```

#### Java code

```java
int n = 5;

for (int i = n; i >= 1; i--) {

    for (int j = 1; j <= i; j++) {

        System.out.print((char) ('A' + j - 1));
    }

    System.out.println();
}
```

---

### 14.4 Reverse Alphabet Triangle

#### Output

```text
A
BA
CBA
DCBA
EDCBA
```

#### Java code

```java
int n = 5;

for (int i = 1; i <= n; i++) {

    for (int j = i; j >= 1; j--) {

        System.out.print((char) ('A' + j - 1));
    }

    System.out.println();
}
```

---

### 14.5 Continuous Alphabet Triangle

#### Output

```text
A
BC
DEF
GHIJ
KLMNO
```

#### Java code

```java
int n = 5;

char ch = 'A';

for (int i = 1; i <= n; i++) {

    for (int j = 1; j <= i; j++) {

        // Print current character
        System.out.print(ch);

        // Move to next character
        ch++;
    }

    System.out.println();
}
```

#### Logic

This follows the same approach as Floyd's triangle, using characters.

For inputs exceeding 26 printed characters, use the following expression to restart from `A` after `Z`.

```java
ch = (ch == 'Z') ? 'A' : (char) (ch + 1);
```

---

### 14.6 Alphabet Pyramid

#### Output

```text
    A
   ABA
  ABCBA
 ABCDCBA
ABCDEDCBA
```

#### Java code

```java
int n = 5;

for (int i = 1; i <= n; i++) {

    // Leading spaces
    for (int j = 1; j <= n - i; j++) {
        System.out.print(" ");
    }

    // Increasing alphabets
    for (int j = 1; j <= i; j++) {
        System.out.print((char) ('A' + j - 1));
    }

    // Decreasing alphabets
    for (int j = i - 1; j >= 1; j--) {
        System.out.print((char) ('A' + j - 1));
    }

    System.out.println();
}
```
