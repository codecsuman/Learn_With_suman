---
{
  "schemaVersion": 1,
  "id": "java-core-java-java-fundamentals-data-types",
  "slug": "data-types",
  "title": "Primitive and non-primitive data types",
  "order": 5,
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
## 5. Primitive and Non-Primitive Data Types

### 5.1 What is a Data Type?

A data type defines the kind of value a variable can store and the operations that can be performed on it.

Java data types are broadly divided into two categories.

```mermaid
flowchart TD
    A[Java Data Types] --> B[Primitive]
    A --> C[Reference]
    B --> D[Integer Types]
    B --> E[Floating-Point Types]
    B --> F[char]
    B --> G[boolean]
    D --> H[byte, short, int, long]
    E --> I[float, double]
    C --> J[Classes and Interfaces]
    C --> K[Arrays]
    C --> L[Strings and Enums]
```

### 5.2 Eight Primitive Data Types

| Data type | Size | Range or values | Field default |
|---|---:|---|---|
| byte | 8 bits | -128 to 127 | 0 |
| short | 16 bits | -32,768 to 32,767 | 0 |
| int | 32 bits | -2³¹ to 2³¹−1 | 0 |
| long | 64 bits | -2⁶³ to 2⁶³−1 | 0L |
| float | 32 bits | Approximately ±3.4 × 10³⁸ maximum finite magnitude | 0.0f |
| double | 64 bits | Approximately ±1.8 × 10³⁰⁸ maximum finite magnitude | 0.0d |
| char | 16 bits | 0 to 65,535 | `'\u0000'` |
| boolean | JVM-dependent storage | true or false | false |

Default values apply to fields and array elements. Local variables require assignment before use.

### 5.3 byte

```java
byte age = 100;

System.out.println(age);
```

Output

```text
100
```

Useful when storing large quantities of small integer values or binary data.

```java
byte number = 128; // Compilation error
```

The maximum value of byte is 127.

### 5.4 short

```java
short population = 30000;

System.out.println(population);
```

Output

```text
30000
```

### 5.5 int

The most commonly used integer type in Java and DSA.

```java
int salary = 50000;

System.out.println(salary);
```

Output

```text
50000
```

### 5.6 long

Used to store large integer values.

```java
long population = 8000000000L;

System.out.println(population);
```

Output

```text
8000000000
```

Use the `L` suffix for integer literals that exceed the `int` range.

### 5.7 float

```java
float price = 99.99f;

System.out.println(price);
```

Output

```text
99.99
```

The `f` suffix specifies a float literal.

### 5.8 double

```java
double percentage = 89.56789;

System.out.println(percentage);
```

Output

```text
89.56789
```

Double provides greater precision than float.

| Feature | float | double |
|---|---|---|
| Size | 32 bits | 64 bits |
| Precision | Approximately 6–7 decimal digits | Approximately 15–16 decimal digits |
| Suffix | f | d, optional |
| Default decimal literal | No | Yes |

For exact decimal calculations, such as monetary amounts, Java provides `BigDecimal`.

### 5.9 char

Stores a single UTF-16 code unit.

```java
char grade = 'A';

System.out.println(grade);
```

Output

```text
A
```

#### Character to Integer

```java
char ch = 'A';

System.out.println((int) ch);
```

Output

```text
65
```

#### Integer to Character

```java
int number = 97;

System.out.println((char) number);
```

Output

```text
a
```

#### Important Character Values

| Character | Decimal value |
|---|---:|
| A | 65 |
| Z | 90 |
| a | 97 |
| z | 122 |
| 0 | 48 |
| 9 | 57 |

These values are particularly useful in String and DSA problems.

### 5.10 boolean

```java
boolean isLoggedIn = true;

System.out.println(isLoggedIn);
```

Output

```text
true
```

Boolean values are commonly used in conditions.

```java
int age = 20;

boolean eligible = age >= 18;

System.out.println(eligible);
```

Output

```text
true
```

### 5.11 Non-Primitive Data Types

Non-primitive data types are also called reference types.

Examples include:

- String
- Array
- Class
- Interface
- Enum
- Record
- Wrapper classes

#### String

```java
String name = "Suman";

System.out.println(name);
```

#### Array

```java
int[] numbers = {10, 20, 30};

System.out.println(numbers[1]);
```

Output

```text
20
```

#### Class and Object

```java
class Student {

    String name = "Suman";
}

public class Main {

    public static void main(String[] args) {

        Student student = new Student();

        System.out.println(student.name);
    }
}
```

Output

```text
Suman
```

### 5.12 Primitive vs Non-Primitive Data Types

| Feature | Primitive | Non-primitive |
|---|---|---|
| Stores | Primitive value | Object reference or null |
| Types | Eight built-in types | Many built-in and user-defined types |
| Can be null | No | Yes |
| Direct method calls | No | Generally yes |
| Examples | int, double, char | String, Array, Student |
| Field default | Zero, false or null character | null |

### 5.13 Wrapper Classes

Every primitive type has a corresponding wrapper class.

| Primitive | Wrapper |
|---|---|
| byte | Byte |
| short | Short |
| int | Integer |
| long | Long |
| float | Float |
| double | Double |
| char | Character |
| boolean | Boolean |

```java
int a = 10;

Integer b = a; // Autoboxing

int c = b; // Unboxing

System.out.println(c);
```

Output

```text
10
```

Wrapper classes are important when working with collections.

```java
ArrayList<Integer> numbers = new ArrayList<>();
```

### 5.14 Integer Overflow

Integer overflow occurs when a calculation exceeds the maximum representable integer value.

```java
int number = Integer.MAX_VALUE;

System.out.println(number);

number++;

System.out.println(number);
```

Output

```text
2147483647
-2147483648
```

#### Important DSA Example

```java
int a = 100000;
int b = 100000;

long result = a * b;

System.out.println(result);
```

Output

```text
1410065408
```

The multiplication happens using `int` arithmetic before assignment to `long`.

#### Correct Solution

```java
int a = 100000;
int b = 100000;

long result = (long) a * b;

System.out.println(result);
```

Output

```text
10000000000
```

**Placement tip:** Always check input constraints before choosing between `int` and `long`.
