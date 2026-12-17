---
{
  "schemaVersion": 1,
  "id": "java-core-java-java-fundamentals-operators",
  "slug": "operators",
  "title": "Operators",
  "order": 7,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Fundamentals"
  ],
  "role": "lesson",
  "topicGroup": "Java Fundamentals",
  "difficulty": "beginner"
}
---
## 7. Operators in Java

Operators are symbols used to perform operations on values and variables.

### 7.1 Types of Operators

| Category | Operators |
|---|---|
| Arithmetic | `+ - * / %` |
| Unary | `++ -- + - ! ~` |
| Assignment | `= += -= *= /= %=` |
| Relational | `== != > < >= <=` |
| Logical | `&&` `\|\|` `!` |
| Bitwise | `&` `\|` `^` `~` |
| Shift | `<< >> >>>` |
| Ternary | `? :` |
| Type comparison | `instanceof` |

### 7.2 Arithmetic Operators

```java
int a = 10;
int b = 3;

System.out.println(a + b);
System.out.println(a - b);
System.out.println(a * b);
System.out.println(a / b);
System.out.println(a % b);
```

Output

```text
13
7
30
3
1
```

| Operator | Operation | Result |
|---|---|---:|
| + | Addition | 13 |
| - | Subtraction | 7 |
| * | Multiplication | 30 |
| / | Division | 3 |
| % | Remainder | 1 |

#### Integer Division

```java
System.out.println(5 / 2);
System.out.println(5.0 / 2);
System.out.println((double) 5 / 2);
```

Output

```text
2
2.5
2.5
```

#### Modulus Operator in DSA

Check whether a number is even.

```java
int number = 10;

System.out.println(number % 2 == 0);
```

Extract the last digit of a positive integer.

```java
int number = 1234;

System.out.println(number % 10);
```

Output

```text
4
```

Remove the last digit.

```java
int number = 1234;

System.out.println(number / 10);
```

Output

```text
123
```

These operations are essential for palindrome, Armstrong, reverse number and sum-of-digits problems.

### 7.3 Unary Operators

#### Increment Operator

```java
int a = 5;

a++;

System.out.println(a);
```

Output

```text
6
```

#### Pre-increment

```java
int a = 5;

int b = ++a;

System.out.println(a);
System.out.println(b);
```

Output

```text
6
6
```

The variable is incremented before its value is used.

#### Post-increment

```java
int a = 5;

int b = a++;

System.out.println(a);
System.out.println(b);
```

Output

```text
6
5
```

The original value is used before the increment takes effect on the variable.

#### Comparison

| Expression | Initial a | Assigned b | Final a |
|---|---:|---:|---:|
| `b = ++a` | 5 | 6 | 6 |
| `b = a++` | 5 | 5 | 6 |
| `b = --a` | 5 | 4 | 4 |
| `b = a--` | 5 | 5 | 4 |

#### Interview Output Question

```java
int a = 5;

int result = a++ + ++a;

System.out.println(result);
System.out.println(a);
```

#### Dry Run

| Step | Expression | Value used | Current a |
|---|---|---:|---:|
| 1 | Initial value | — | 5 |
| 2 | a++ | 5 | 6 |
| 3 | ++a | 7 | 7 |
| 4 | 5 + 7 | 12 | 7 |

Output

```text
12
7
```

Java evaluates operands from left to right.

### 7.4 Assignment Operators

Assume each row starts with `a = 10`.

| Operator | Example | Result |
|---|---|---:|
| = | `a = 5` | 5 |
| += | `a += 5` | 15 |
| -= | `a -= 5` | 5 |
| *= | `a *= 5` | 50 |
| /= | `a /= 5` | 2 |
| %= | `a %= 5` | 0 |

#### Important Interview Question

```java
byte a = 10;

a += 5;

System.out.println(a);
```

Output

```text
15
```

However:

```java
byte a = 10;

a = a + 5; // Compilation error
```

Compound assignment performs an implicit conversion back to the variable's type.

### 7.5 Relational Operators

```java
int a = 10;
int b = 20;

System.out.println(a == b);
System.out.println(a != b);
System.out.println(a > b);
System.out.println(a < b);
System.out.println(a >= b);
System.out.println(a <= b);
```

Output

```text
false
true
false
true
false
true
```

### 7.6 Logical Operators

| Operator | Name | Meaning |
|---|---|---|
| `&&` | Logical AND | Both conditions must be true |
| `\|\|` | Logical OR | At least one condition must be true |
| `!` | Logical NOT | Reverses the boolean value |

#### Truth Table

| A | B | A AND B | A OR B | NOT A |
|---|---|---|---|---|
| true | true | true | true | false |
| true | false | false | true | false |
| false | true | false | true | true |
| false | false | false | false | true |

#### Example

```java
int age = 22;
boolean hasDegree = true;

boolean eligible = age >= 18 && hasDegree;

System.out.println(eligible);
```

Output

```text
true
```

#### Short-Circuit Evaluation

```java
int a = 0;

boolean result = a != 0 && 10 / a > 2;

System.out.println(result);
```

Output

```text
false
```

The first condition is false, so Java skips the second condition and avoids division by zero.

### 7.7 Bitwise Operators

Bitwise operators perform operations on individual bits of integer values.

Consider:

```java
int a = 5;
int b = 3;
```

| Number | Binary representation |
|---|---|
| 5 | 0101 |
| 3 | 0011 |

| Operator | Expression | Binary result | Decimal |
|---|---|---|---:|
| AND | `5 & 3` | 0001 | 1 |
| OR | `5 \| 3` | 0111 | 7 |
| XOR | `5 ^ 3` | 0110 | 6 |
| Complement | `~5` | Signed 32-bit complement | -6 |

```java
int a = 5;
int b = 3;

System.out.println(a & b);
System.out.println(a | b);
System.out.println(a ^ b);
System.out.println(~a);
```

Output

```text
1
7
6
-6
```

#### Important XOR Properties

```java
a ^ a = 0
a ^ 0 = a
```

#### DSA Application — Find Single Number

LeetCode 136

```java
public class Main {

    public static void main(String[] args) {

        int[] nums = {4, 1, 2, 1, 2};

        int result = 0;

        for (int num : nums) {

            result = result ^ num;
        }

        System.out.println(result);
    }
}
```

Output

```text
4
```

#### Dry Run

| Iteration | Number | Previous result | New result |
|---|---:|---:|---:|
| 1 | 4 | 0 | 4 |
| 2 | 1 | 4 | 5 |
| 3 | 2 | 5 | 7 |
| 4 | 1 | 7 | 6 |
| 5 | 2 | 6 | 4 |

Every duplicate pair cancels through XOR.

- Time complexity — O(n)
- Auxiliary space complexity — O(1)

This solution assumes every other number occurs exactly twice.

### 7.8 Shift Operators

| Operator | Name | Example | Result |
|---|---|---|---:|
| `<<` | Left shift | `5 << 1` | 10 |
| `>>` | Signed right shift | `8 >> 1` | 4 |
| `>>>` | Unsigned right shift | `8 >>> 1` | 4 |

```java
System.out.println(5 << 1);
System.out.println(8 >> 1);
System.out.println(-8 >> 1);
System.out.println(-8 >>> 1);
```

Output

```text
10
4
-4
2147483644
```

The unsigned right shift fills newly introduced leftmost bits with zero.

### 7.9 Ternary Operator

A shorter way to select between two expressions based on a condition.

#### Syntax

```java
condition ? valueIfTrue : valueIfFalse;
```

#### Example — Even or Odd

```java
int number = 10;

String result = number % 2 == 0 ? "Even" : "Odd";

System.out.println(result);
```

Output

```text
Even
```

#### Example — Maximum of Two Numbers

```java
int a = 10;
int b = 20;

int max = a > b ? a : b;

System.out.println(max);
```

Output

```text
20
```

#### Example — Maximum of Three Numbers

```java
int a = 10;
int b = 20;
int c = 30;

int max = (a > b)
        ? (a > c ? a : c)
        : (b > c ? b : c);

System.out.println(max);
```

Output

```text
30
```

### 7.10 instanceof Operator

Checks whether an object is an instance of a compatible reference type.

```java
Object obj = "Hello Java";

System.out.println(obj instanceof String);
System.out.println(obj instanceof Integer);
```

Output

```text
true
false
```

### 7.11 Operator Precedence

Higher-precedence operators are evaluated according to their grouping rules before lower-precedence operators.

| Priority | Operators |
|---|---|
| 1 | Postfix `++ --` |
| 2 | Unary `++ -- + - ! ~` and casts |
| 3 | `* / %` |
| 4 | `+ -` |
| 5 | `<< >> >>>` |
| 6 | `< <= > >= instanceof` |
| 7 | `== !=` |
| 8 | `&` |
| 9 | `^` |
| 10 | `\|` |
| 11 | `&&` |
| 12 | `\|\|` |
| 13 | `? :` |
| 14 | Assignment operators |

Parentheses can be used to explicitly control grouping.

```java
System.out.println(10 + 5 * 2);
System.out.println((10 + 5) * 2);
```

Output

```text
20
30
```
