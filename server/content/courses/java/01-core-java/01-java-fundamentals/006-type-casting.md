---
{
  "schemaVersion": 1,
  "id": "java-core-java-java-fundamentals-type-casting",
  "slug": "type-casting",
  "title": "Type casting",
  "order": 6,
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
## 6. Type Casting

### 6.1 What is Type Casting?

Type casting is the conversion of a value from one data type to another.

Java supports two main types of numeric casting.

1. Widening casting
2. Narrowing casting

### 6.2 Widening Casting — Implicit Conversion

Java automatically performs supported widening conversions.

```mermaid
flowchart LR
    A[byte] --> B[short]
    B --> C[int]
    D[char] --> C
    C --> E[long]
    E --> F[float]
    F --> G[double]
```

#### Example

```java
int number = 100;

double result = number;

System.out.println(result);
```

Output

```text
100.0
```

#### Multiple Conversions

```java
byte a = 10;

short b = a;
int c = b;
long d = c;
float e = d;
double f = e;

System.out.println(f);
```

Output

```text
10.0
```

Widening can still lose precision when large integers are converted into floating-point values.

### 6.3 Narrowing Casting — Explicit Conversion

The programmer explicitly requests a narrowing conversion.

#### Syntax

```java
targetType variable = (targetType) value;
```

#### Example

```java
double price = 99.99;

int amount = (int) price;

System.out.println(amount);
```

Output

```text
99
```

The fractional portion is discarded.

### 6.4 Data Loss During Casting

```java
int a = 130;

byte b = (byte) a;

System.out.println(b);
```

Output

```text
-126
```

#### Why?

A byte can represent 256 different values.

The conversion retains the lowest eight bits.

```text
130 - 256 = -126
```

### 6.5 Widening vs Narrowing

| Feature | Widening | Narrowing |
|---|---|---|
| Conversion | Automatic | Generally explicit |
| Example | int to double | double to int |
| Cast operator | Usually unnecessary | Usually required |
| Data loss | Precision loss possible | Data or precision loss possible |
| Example syntax | `double b = a;` | `int b = (int) a;` |

### 6.6 Type Promotion

Java automatically promotes smaller integer types during arithmetic operations.

```java
byte a = 10;
byte b = 20;

int result = a + b;

System.out.println(result);
```

Output

```text
30
```

The following produces a compilation error.

```java
byte a = 10;
byte b = 20;

byte result = a + b;
```

Both operands are promoted to `int`.

#### Correct Solution

```java
byte result = (byte) (a + b);
```

### 6.7 String to Integer Conversion

```java
String number = "123";

int result = Integer.parseInt(number);

System.out.println(result + 10);
```

Output

```text
133
```

### 6.8 Integer to String Conversion

```java
int number = 123;

String result = String.valueOf(number);

System.out.println(result + 10);
```

Output

```text
12310
```

### 6.9 Common Conversion Methods

| Conversion | Method |
|---|---|
| String to int | `Integer.parseInt(str)` |
| String to long | `Long.parseLong(str)` |
| String to double | `Double.parseDouble(str)` |
| String to float | `Float.parseFloat(str)` |
| String to boolean | `Boolean.parseBoolean(str)` |
| int to String | `String.valueOf(number)` |
| Character to integer code | `(int) ch` |
| Integer to character | `(char) number` |
| Digit character to number | `ch - '0'` |

Parsing a String is a conversion operation performed by a method and is distinct from primitive casting.
