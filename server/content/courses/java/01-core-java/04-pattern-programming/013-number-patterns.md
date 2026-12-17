---
{
  "schemaVersion": 1,
  "id": "java-core-java-pattern-programming-number-patterns",
  "slug": "number-patterns",
  "title": "13. Number Patterns",
  "order": 13,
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
## 13. Number Patterns

Number patterns help you understand the relationship between row indexes, column indexes and mathematical expressions.

For the following examples, place each Java snippet inside the `main()` method.

### 13.1 Increasing Number Triangle

#### Output

```text
1
12
123
1234
12345
```

#### Java code

```java
int n = 5;

for (int i = 1; i <= n; i++) {

    for (int j = 1; j <= i; j++) {

        // Print column number
        System.out.print(j);
    }

    System.out.println();
}
```

#### Logic

Print the column number `j`.

---

### 13.2 Repeated Number Triangle

#### Output

```text
1
22
333
4444
55555
```

#### Java code

```java
int n = 5;

for (int i = 1; i <= n; i++) {

    for (int j = 1; j <= i; j++) {

        // Print row number
        System.out.print(i);
    }

    System.out.println();
}
```

#### Logic

Print the row number `i` repeatedly.

---

### 13.3 Inverted Number Triangle

#### Output

```text
12345
1234
123
12
1
```

#### Java code

```java
int n = 5;

for (int i = n; i >= 1; i--) {

    for (int j = 1; j <= i; j++) {
        System.out.print(j);
    }

    System.out.println();
}
```

---

### 13.4 Reverse Number Triangle

#### Output

```text
1
21
321
4321
54321
```

#### Java code

```java
int n = 5;

for (int i = 1; i <= n; i++) {

    // Start from current row number
    for (int j = i; j >= 1; j--) {

        System.out.print(j);
    }

    System.out.println();
}
```

---

### 13.5 Binary Triangle — 0 and 1 Pattern

#### Output

```text
1
01
101
0101
10101
```

#### Java code

```java
int n = 5;

for (int i = 1; i <= n; i++) {

    for (int j = 1; j <= i; j++) {

        // Check whether the sum is even
        if ((i + j) % 2 == 0) {
            System.out.print("1");
        } else {
            System.out.print("0");
        }
    }

    System.out.println();
}
```

#### Logic

```java
(i + j) % 2 == 0
```

- Even sum prints `1`.
- Odd sum prints `0`.

#### Dry run

| i | j | i + j | Output |
|---:|---:|---:|---:|
| 1 | 1 | 2 | 1 |
| 2 | 1 | 3 | 0 |
| 2 | 2 | 4 | 1 |
| 3 | 1 | 4 | 1 |
| 3 | 2 | 5 | 0 |
| 3 | 3 | 6 | 1 |

---

### 13.6 Palindromic Number Pyramid

#### Output

```text
    1
   121
  12321
 1234321
123454321
```

#### Approach

Divide every row into three parts.

- Leading spaces.
- Increasing numbers.
- Decreasing numbers.

#### Java code

```java
int n = 5;

for (int i = 1; i <= n; i++) {

    // Leading spaces
    for (int j = 1; j <= n - i; j++) {
        System.out.print(" ");
    }

    // Increasing numbers
    for (int j = 1; j <= i; j++) {
        System.out.print(j);
    }

    // Decreasing numbers
    for (int j = i - 1; j >= 1; j--) {
        System.out.print(j);
    }

    System.out.println();
}
```

#### Dry run for row 4

| Section | Output |
|---|---|
| Spaces | 1 space |
| Increasing | `1234` |
| Decreasing | `321` |
| Complete number | `1234321` |

The decreasing loop starts from `i - 1` to avoid repeating the middle number.

---

### 13.7 Reverse Palindromic Number Pyramid

#### Output

```text
    1
   212
  32123
 4321234
543212345
```

#### Java code

```java
int n = 5;

for (int i = 1; i <= n; i++) {

    // Leading spaces
    for (int j = 1; j <= n - i; j++) {
        System.out.print(" ");
    }

    // Decreasing numbers
    for (int j = i; j >= 1; j--) {
        System.out.print(j);
    }

    // Increasing numbers
    for (int j = 2; j <= i; j++) {
        System.out.print(j);
    }

    System.out.println();
}
```

---

### 13.8 Number Square Pattern

#### Output

```text
12345
12345
12345
12345
12345
```

#### Java code

```java
int n = 5;

for (int i = 1; i <= n; i++) {

    for (int j = 1; j <= n; j++) {
        System.out.print(j);
    }

    System.out.println();
}
```

---

### 13.9 Concentric Number Square

**Difficulty — Advanced**

#### Input

```text
n = 4
```

#### Output

```text
4 4 4 4 4 4 4
4 3 3 3 3 3 4
4 3 2 2 2 3 4
4 3 2 1 2 3 4
4 3 2 2 2 3 4
4 3 3 3 3 3 4
4 4 4 4 4 4 4
```

#### Approach

Calculate the distance of every position from its nearest boundary.

The matrix size is

```java
size = 2 * n - 1;
```

#### Java code

```java
int n = 4;

int size = 2 * n - 1;

for (int i = 0; i < size; i++) {

    for (int j = 0; j < size; j++) {

        int top = i;
        int left = j;
        int bottom = size - 1 - i;
        int right = size - 1 - j;

        // Find nearest boundary
        int distance = Math.min(
            Math.min(top, bottom),
            Math.min(left, right)
        );

        // Calculate current layer value
        System.out.print((n - distance) + " ");
    }

    System.out.println();
}
```

#### Dry run

For the centre position `(3, 3)`

```java
top = 3;
bottom = 3;
left = 3;
right = 3;
```

Minimum distance

```java
distance = 3;
```

Final number

```java
4 - 3 = 1
```

This pattern develops the logical thinking required for matrix-based DSA problems.
