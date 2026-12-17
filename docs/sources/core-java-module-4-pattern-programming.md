Pattern programming is one of the best ways to improve your **logical thinking, problem-solving ability, nested loops, and mathematical understanding** before starting DSA.

This module covers all 14 pattern topics with Java code, output, logic, dry runs and complexity analysis.

---

# 1. Understanding Pattern Programming

## 1.1 What is Pattern Programming?

Pattern programming means arranging stars, numbers, alphabets or other characters in a particular structure using loops and conditional statements.

Example output

```text
*
**
***
****
*****
```

We can generate this pattern using nested loops.

```java
public class Main {
    public static void main(String[] args) {

        int n = 5;

        for (int i = 1; i <= n; i++) {

            for (int j = 1; j <= i; j++) {
                System.out.print("*");
            }

            System.out.println();
        }
    }
}
```

## 1.2 Understanding Nested Loops

| Component | Responsibility |
|---|---|
| Outer loop | Controls the number of rows |
| Inner loop | Controls the columns |
| Space loop | Controls alignment |
| Star loop | Prints stars |
| Number loop | Prints numbers |
| Conditional statements | Control boundaries and special shapes |
| `System.out.print()` | Prints on the same line |
| `System.out.println()` | Moves to the next line |

## 1.3 How to Solve Any Pattern Question

Follow these five steps.

1. Count the total number of rows.
2. Count the spaces in each row.
3. Count the stars, numbers or characters in each row.
4. Find the relationship between the row number and the printed elements.
5. Convert that relationship into Java loops.

For example, consider this pyramid.

```text
    *
   ***
  *****
 *******
*********
```

| Row `i` | Spaces | Stars |
|---:|---:|---:|
| 1 | 4 | 1 |
| 2 | 3 | 3 |
| 3 | 2 | 5 |
| 4 | 1 | 7 |
| 5 | 0 | 9 |

The formulas are

```java
spaces = n - i;
stars = 2 * i - 1;
```

Understanding these relationships is the most important part of pattern programming.

---

# 2. Square Pattern

## Problem statement

Write a Java program to print a square pattern containing `n` rows and `n` columns.

### Input

```text
n = 5
```

### Output

```text
* * * * *
* * * * *
* * * * *
* * * * *
* * * * *
```

## Approach

- The outer loop executes `n` times.
- The inner loop executes `n` times for every row.
- Every position contains a star.
- Move to the next line after completing each row.

## Java code

```java
public class Main {
    public static void main(String[] args) {

        int n = 5;

        // Controls rows
        for (int i = 1; i <= n; i++) {

            // Controls columns
            for (int j = 1; j <= n; j++) {

                // Print star
                System.out.print("* ");
            }

            // Move to next row
            System.out.println();
        }
    }
}
```

## Code explanation

### Outer loop

```java
for (int i = 1; i <= n; i++)
```

This loop controls how many rows will be printed.

For `n = 5`, the values of `i` are `1, 2, 3, 4, 5`.

### Inner loop

```java
for (int j = 1; j <= n; j++)
```

This loop prints five stars in every row.

### Printing stars

```java
System.out.print("* ");
```

Prints a star followed by a space on the same line.

### Changing the line

```java
System.out.println();
```

Moves the cursor to the next row.

## Dry run

| Row `i` | Values of `j` | Output |
|---:|---|---|
| 1 | 1–5 | `* * * * *` |
| 2 | 1–5 | `* * * * *` |
| 3 | 1–5 | `* * * * *` |
| 4 | 1–5 | `* * * * *` |
| 5 | 1–5 | `* * * * *` |

## Complexity

- **Time complexity:** O(n²)
- **Auxiliary space:** O(1)

---

# 3. Hollow Square Pattern

## Problem statement

Print a square where only the boundaries contain stars and the inside remains empty.

### Output

```text
* * * * *
*       *
*       *
*       *
* * * * *
```

## Approach

A square has four boundaries.

| Boundary | Condition |
|---|---|
| First row | `i == 1` |
| Last row | `i == n` |
| First column | `j == 1` |
| Last column | `j == n` |

Whenever any of these conditions are true, print a star. Otherwise, print spaces.

## Java code

```java
public class Main {
    public static void main(String[] args) {

        int n = 5;

        for (int i = 1; i <= n; i++) {

            for (int j = 1; j <= n; j++) {

                // Check all four boundaries
                if (i == 1 || i == n ||
                    j == 1 || j == n) {

                    System.out.print("* ");

                } else {

                    // Empty inside area
                    System.out.print("  ");
                }
            }

            System.out.println();
        }
    }
}
```

## Important condition

```java
if (i == 1 || i == n || j == 1 || j == n)
```

Here, `||` represents the logical OR operator.

Only one condition needs to be true to print a star.

## Dry run for the third row

When `i = 3` and `n = 5`.

| i | j | Boundary condition | Result |
|---:|---:|---|---|
| 3 | 1 | First column | Star |
| 3 | 2 | False | Space |
| 3 | 3 | False | Space |
| 3 | 4 | False | Space |
| 3 | 5 | Last column | Star |

```text
*       *
```

## Complexity

- **Time:** O(n²)
- **Space:** O(1)

---

# 4. Right-Angled Triangle

## Problem statement

Print a triangle where the number of stars increases by one in every row.

### Output

```text
*
* *
* * *
* * * *
* * * * *
```

## Pattern observation

| Row | Stars |
|---:|---:|
| 1 | 1 |
| 2 | 2 |
| 3 | 3 |
| 4 | 4 |
| 5 | 5 |

### Formula

```java
stars = i;
```

## Java code

```java
public class Main {
    public static void main(String[] args) {

        int n = 5;

        // Outer loop controls rows
        for (int i = 1; i <= n; i++) {

            // Print i stars
            for (int j = 1; j <= i; j++) {

                System.out.print("* ");
            }

            System.out.println();
        }
    }
}
```

## Most important line

```java
for (int j = 1; j <= i; j++)
```

The inner loop depends on the current row number.

When `i = 3`, the loop becomes

```java
for (int j = 1; j <= 3; j++)
```

Therefore, three stars are printed.

## Dry run

| i | Inner loop | Output |
|---:|---|---|
| 1 | `j <= 1` | `*` |
| 2 | `j <= 2` | `* *` |
| 3 | `j <= 3` | `* * *` |
| 4 | `j <= 4` | `* * * *` |
| 5 | `j <= 5` | `* * * * *` |

Total stars printed

\[
1+2+3+\cdots+n=\frac{n(n+1)}{2}
\]

## Complexity

- **Time:** O(n²)
- **Space:** O(1)

---

# 5. Inverted Triangle

## Problem statement

Print a triangle where the number of stars decreases by one in every row.

### Output

```text
* * * * *
* * * *
* * *
* *
*
```

## Pattern observation

| Row `i` | Stars |
|---:|---:|
| 1 | 5 |
| 2 | 4 |
| 3 | 3 |
| 4 | 2 |
| 5 | 1 |

### Formula

```java
stars = n - i + 1;
```

## Java code

```java
public class Main {
    public static void main(String[] args) {

        int n = 5;

        for (int i = 1; i <= n; i++) {

            // Decrease stars after every row
            for (int j = 1; j <= n - i + 1; j++) {

                System.out.print("* ");
            }

            System.out.println();
        }
    }
}
```

## Why use `n - i + 1`?

For `n = 5`

| i | Calculation | Stars |
|---:|---|---:|
| 1 | 5 − 1 + 1 | 5 |
| 2 | 5 − 2 + 1 | 4 |
| 3 | 5 − 3 + 1 | 3 |
| 4 | 5 − 4 + 1 | 2 |
| 5 | 5 − 5 + 1 | 1 |

Without `+1`, the first row would contain four stars and the last row would be empty.

## Alternative approach using a reverse loop

```java
int n = 5;

for (int i = n; i >= 1; i--) {

    for (int j = 1; j <= i; j++) {
        System.out.print("* ");
    }

    System.out.println();
}
```

## Complexity

- **Time:** O(n²)
- **Space:** O(1)

---

# 6. Pyramid Pattern

## Problem statement

Print a centred pyramid using stars.

### Output

```text
    *
   ***
  *****
 *******
*********
```

## Pattern observation

| Row `i` | Leading spaces | Stars |
|---:|---:|---:|
| 1 | 4 | 1 |
| 2 | 3 | 3 |
| 3 | 2 | 5 |
| 4 | 1 | 7 |
| 5 | 0 | 9 |

## Formulas

```java
spaces = n - i;
stars = 2 * i - 1;
```

## Java code

```java
public class Main {
    public static void main(String[] args) {

        int n = 5;

        // Controls rows
        for (int i = 1; i <= n; i++) {

            // Print leading spaces
            for (int j = 1; j <= n - i; j++) {
                System.out.print(" ");
            }

            // Print odd number of stars
            for (int j = 1; j <= 2 * i - 1; j++) {
                System.out.print("*");
            }

            // Move to next line
            System.out.println();
        }
    }
}
```

## Code explanation

### Part 1 — Printing spaces

```java
for (int j = 1; j <= n - i; j++) {
    System.out.print(" ");
}
```

The number of spaces decreases as the row number increases.

This produces the centred alignment.

### Part 2 — Printing stars

```java
for (int j = 1; j <= 2 * i - 1; j++) {
    System.out.print("*");
}
```

The stars follow an odd-number sequence.

```text
1, 3, 5, 7, 9
```

The mathematical formula for the `i`th positive odd number is

\[
2i-1
\]

## Dry run for row 3

```java
n = 5;
i = 3;
```

Spaces

```java
5 - 3 = 2
```

Stars

```java
2 * 3 - 1 = 5
```

Output

```text
  *****
```

## Complexity

- **Time:** O(n²)
- **Space:** O(1)

**Important interview point:** Two consecutive inner loops inside an outer loop still produce O(n²) complexity because their operations are added.

---

# 7. Inverted Pyramid

## Problem statement

Print a pyramid in reverse order.

### Output

```text
*********
 *******
  *****
   ***
    *
```

## Pattern observation

| Row | Spaces | Stars |
|---:|---:|---:|
| 1 | 0 | 9 |
| 2 | 1 | 7 |
| 3 | 2 | 5 |
| 4 | 3 | 3 |
| 5 | 4 | 1 |

## Formulas

```java
spaces = i - 1;
stars = 2 * (n - i) + 1;
```

## Java code

```java
public class Main {
    public static void main(String[] args) {

        int n = 5;

        for (int i = 1; i <= n; i++) {

            // Increase spaces
            for (int j = 1; j <= i - 1; j++) {
                System.out.print(" ");
            }

            // Decrease stars
            for (int j = 1; j <= 2 * (n - i) + 1; j++) {
                System.out.print("*");
            }

            System.out.println();
        }
    }
}
```

## Alternative approach

Reverse the outer loop of the normal pyramid.

```java
int n = 5;

for (int i = n; i >= 1; i--) {

    for (int j = 1; j <= n - i; j++) {
        System.out.print(" ");
    }

    for (int j = 1; j <= 2 * i - 1; j++) {
        System.out.print("*");
    }

    System.out.println();
}
```

## Complexity

- **Time:** O(n²)
- **Space:** O(1)

---

# 8. Diamond Pattern

## Problem statement

Print a diamond by combining a normal pyramid and an inverted pyramid.

### Output

```text
    *
   ***
  *****
 *******
*********
 *******
  *****
   ***
    *
```

## Approach

Divide the problem into two parts.

### Upper half

```text
    *
   ***
  *****
 *******
*********
```

### Lower half

```text
 *******
  *****
   ***
    *
```

The lower half starts from `n - 1` to avoid printing the middle row twice.

## Java code

```java
public class Main {
    public static void main(String[] args) {

        int n = 5;

        // Upper half
        for (int i = 1; i <= n; i++) {

            // Print spaces
            for (int j = 1; j <= n - i; j++) {
                System.out.print(" ");
            }

            // Print stars
            for (int j = 1; j <= 2 * i - 1; j++) {
                System.out.print("*");
            }

            System.out.println();
        }

        // Lower half
        for (int i = n - 1; i >= 1; i--) {

            // Print spaces
            for (int j = 1; j <= n - i; j++) {
                System.out.print(" ");
            }

            // Print stars
            for (int j = 1; j <= 2 * i - 1; j++) {
                System.out.print("*");
            }

            System.out.println();
        }
    }
}
```

## Why start from `n - 1`?

```java
for (int i = n - 1; i >= 1; i--)
```

If we start from `n`, the middle row will appear twice.

```text
*********
*********
```

Starting from `n - 1` avoids this duplication.

## Dry run

| Row | Loop value `i` | Spaces | Stars |
|---:|---:|---:|---:|
| 1 | 1 | 4 | 1 |
| 2 | 2 | 3 | 3 |
| 3 | 3 | 2 | 5 |
| 4 | 4 | 1 | 7 |
| 5 | 5 | 0 | 9 |
| 6 | 4 | 1 | 7 |
| 7 | 3 | 2 | 5 |
| 8 | 2 | 3 | 3 |
| 9 | 1 | 4 | 1 |

Total number of rows

\[
2n-1
\]

## Complexity

- **Time:** O(n²)
- **Space:** O(1)

---

# 9. Hollow Diamond Pattern

## Problem statement

Print a diamond where only the outer boundaries contain stars.

### Output

```text
    *
   * *
  *   *
 *     *
*       *
 *     *
  *   *
   * *
    *
```

## Approach

Use the same logic as the diamond pattern.

Inside each row, print stars only at the first and last positions.

### Boundary condition

```java
j == 1 || j == 2 * i - 1
```

## Java code

```java
public class Main {
    public static void main(String[] args) {

        int n = 5;

        // Upper half
        for (int i = 1; i <= n; i++) {

            // Leading spaces
            for (int j = 1; j <= n - i; j++) {
                System.out.print(" ");
            }

            // Print boundaries
            for (int j = 1; j <= 2 * i - 1; j++) {

                if (j == 1 || j == 2 * i - 1) {
                    System.out.print("*");
                } else {
                    System.out.print(" ");
                }
            }

            System.out.println();
        }

        // Lower half
        for (int i = n - 1; i >= 1; i--) {

            // Leading spaces
            for (int j = 1; j <= n - i; j++) {
                System.out.print(" ");
            }

            // Print boundaries
            for (int j = 1; j <= 2 * i - 1; j++) {

                if (j == 1 || j == 2 * i - 1) {
                    System.out.print("*");
                } else {
                    System.out.print(" ");
                }
            }

            System.out.println();
        }
    }
}
```

## Dry run for `i = 4`

```java
totalPositions = 2 * 4 - 1;
```

There are seven positions after the leading space.

| j | Condition | Output |
|---:|---|---|
| 1 | First position | Star |
| 2 | False | Space |
| 3 | False | Space |
| 4 | False | Space |
| 5 | False | Space |
| 6 | False | Space |
| 7 | Last position | Star |

```text
 *     *
```

## Complexity

- **Time:** O(n²)
- **Space:** O(1)

---

# 10. Butterfly Pattern

## Problem statement

Print a butterfly-shaped pattern using stars and middle spaces.

### Input

```text
n = 5
```

### Output

```text
*        *
**      **
***    ***
****  ****
**********
****  ****
***    ***
**      **
*        *
```

## Approach

Every row contains three sections.

1. Left-side stars.
2. Middle spaces.
3. Right-side stars.

## Pattern observation

| Row | Left stars | Middle spaces | Right stars |
|---:|---:|---:|---:|
| 1 | 1 | 8 | 1 |
| 2 | 2 | 6 | 2 |
| 3 | 3 | 4 | 3 |
| 4 | 4 | 2 | 4 |
| 5 | 5 | 0 | 5 |

## Formulas

```java
leftStars = i;
spaces = 2 * (n - i);
rightStars = i;
```

## Java code

```java
public class Main {
    public static void main(String[] args) {

        int n = 5;

        // Upper half
        for (int i = 1; i <= n; i++) {

            // Left stars
            for (int j = 1; j <= i; j++) {
                System.out.print("*");
            }

            // Middle spaces
            for (int j = 1; j <= 2 * (n - i); j++) {
                System.out.print(" ");
            }

            // Right stars
            for (int j = 1; j <= i; j++) {
                System.out.print("*");
            }

            System.out.println();
        }

        // Lower half
        for (int i = n - 1; i >= 1; i--) {

            // Left stars
            for (int j = 1; j <= i; j++) {
                System.out.print("*");
            }

            // Middle spaces
            for (int j = 1; j <= 2 * (n - i); j++) {
                System.out.print(" ");
            }

            // Right stars
            for (int j = 1; j <= i; j++) {
                System.out.print("*");
            }

            System.out.println();
        }
    }
}
```

## Why multiply spaces by 2?

The total width of every row is `2 * n`.

Both sides contain `i` stars.

Therefore,

\[
\text{Spaces}=2n-i-i
\]

\[
\text{Spaces}=2(n-i)
\]

For `n = 5` and `i = 3`

```java
2 * (5 - 3) = 4
```

Output

```text
***    ***
```

## Complexity

- **Time:** O(n²)
- **Space:** O(1)

---

# 11. Pascal's Triangle

## Problem statement

Print Pascal's triangle, where every interior number is the sum of the two numbers directly above it.

### Output

```text
    1
   1 1
  1 2 1
 1 3 3 1
1 4 6 4 1
```

## Understanding Pascal's Triangle

- Every row starts with `1`.
- Every row ends with `1`.
- Every interior element is the sum of the two elements above it.
- The elements represent binomial coefficients.

For example

```text
    1  3  3  1
   1  4  6  4  1
```

Here,

```text
1 + 3 = 4
3 + 3 = 6
3 + 1 = 4
```

## Mathematical formula

\[
\binom{n}{r}=\frac{n!}{r!(n-r)!}
\]

We can calculate the next value using the previous value.

\[
C(i,j+1)=C(i,j)\times\frac{i-j}{j+1}
\]

## Java code

```java
public class Main {
    public static void main(String[] args) {

        int n = 5;

        // Pascal's triangle uses zero-based rows
        for (int i = 0; i < n; i++) {

            // Print leading spaces
            for (int j = 0; j < n - i - 1; j++) {
                System.out.print(" ");
            }

            // First number of every row
            long value = 1;

            for (int j = 0; j <= i; j++) {

                // Print current number
                System.out.print(value + " ");

                // Calculate the next number
                value = value * (i - j) / (j + 1);
            }

            System.out.println();
        }
    }
}
```

## Code explanation

### Part 1 — Why start from zero?

```java
for (int i = 0; i < n; i++)
```

Pascal's triangle is commonly represented using zero-based row and column indexes.

| Row index | Values |
|---:|---|
| 0 | 1 |
| 1 | 1 1 |
| 2 | 1 2 1 |
| 3 | 1 3 3 1 |
| 4 | 1 4 6 4 1 |

### Part 2 — Initialising the value

```java
long value = 1;
```

Every row starts with one, so we reset the variable at the beginning of each row.

### Part 3 — Calculating the next number

```java
value = value * (i - j) / (j + 1);
```

This calculates the next binomial coefficient without repeatedly calculating factorials.

## Dry run for `i = 4`

| j | Current value | Calculation | Next value |
|---:|---:|---|---:|
| 0 | 1 | 1 × 4 / 1 | 4 |
| 1 | 4 | 4 × 3 / 2 | 6 |
| 2 | 6 | 6 × 2 / 3 | 4 |
| 3 | 4 | 4 × 1 / 4 | 1 |
| 4 | 1 | 1 × 0 / 5 | 0 |

Output

```text
1 4 6 4 1
```

The final zero is never printed.

## Complexity

- **Time:** O(n²) arithmetic operations.
- **Space:** O(1) with fixed-width integers.

For large inputs, intermediate calculations can overflow `long`. Java's `BigInteger` can handle larger values.

## Related LeetCode questions

- LeetCode 118 — Pascal's Triangle
- LeetCode 119 — Pascal's Triangle II

---

# 12. Floyd's Triangle

## Problem statement

Print consecutive natural numbers in a triangular structure.

### Output

```text
1
2 3
4 5 6
7 8 9 10
11 12 13 14 15
```

## Approach

- Create a variable `num` starting from `1`.
- Print `i` numbers in every row.
- Increment `num` after printing each number.
- Continue counting across rows.

## Java code

```java
public class Main {
    public static void main(String[] args) {

        int n = 5;

        // Starting number
        int num = 1;

        for (int i = 1; i <= n; i++) {

            for (int j = 1; j <= i; j++) {

                // Print current number
                System.out.print(num + " ");

                // Increase number
                num++;
            }

            System.out.println();
        }
    }
}
```

## Why declare `num` outside the loop?

```java
int num = 1;
```

The value must continue from the previous row.

If we declare it inside the outer loop, it will reset to `1` every time.

That would produce

```text
1
1 2
1 2 3
1 2 3 4
1 2 3 4 5
```

## Dry run

| Row | Starting number | Printed numbers | Next number |
|---:|---:|---|---:|
| 1 | 1 | 1 | 2 |
| 2 | 2 | 2 3 | 4 |
| 3 | 4 | 4 5 6 | 7 |
| 4 | 7 | 7 8 9 10 | 11 |
| 5 | 11 | 11 12 13 14 15 | 16 |

## Complexity

- **Time:** O(n²) numbers printed.
- **Space:** O(1)

---

# 13. Number Patterns

Number patterns help you understand the relationship between row indexes, column indexes and mathematical expressions.

For the following examples, place each Java snippet inside the `main()` method.

## 13.1 Increasing Number Triangle

### Output

```text
1
12
123
1234
12345
```

### Java code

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

### Logic

Print the column number `j`.

---

## 13.2 Repeated Number Triangle

### Output

```text
1
22
333
4444
55555
```

### Java code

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

### Logic

Print the row number `i` repeatedly.

---

## 13.3 Inverted Number Triangle

### Output

```text
12345
1234
123
12
1
```

### Java code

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

## 13.4 Reverse Number Triangle

### Output

```text
1
21
321
4321
54321
```

### Java code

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

## 13.5 Binary Triangle — 0 and 1 Pattern

### Output

```text
1
01
101
0101
10101
```

### Java code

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

### Logic

```java
(i + j) % 2 == 0
```

- Even sum prints `1`.
- Odd sum prints `0`.

### Dry run

| i | j | i + j | Output |
|---:|---:|---:|---:|
| 1 | 1 | 2 | 1 |
| 2 | 1 | 3 | 0 |
| 2 | 2 | 4 | 1 |
| 3 | 1 | 4 | 1 |
| 3 | 2 | 5 | 0 |
| 3 | 3 | 6 | 1 |

---

## 13.6 Palindromic Number Pyramid

### Output

```text
    1
   121
  12321
 1234321
123454321
```

### Approach

Divide every row into three parts.

- Leading spaces.
- Increasing numbers.
- Decreasing numbers.

### Java code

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

### Dry run for row 4

| Section | Output |
|---|---|
| Spaces | 1 space |
| Increasing | `1234` |
| Decreasing | `321` |
| Complete number | `1234321` |

The decreasing loop starts from `i - 1` to avoid repeating the middle number.

---

## 13.7 Reverse Palindromic Number Pyramid

### Output

```text
    1
   212
  32123
 4321234
543212345
```

### Java code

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

## 13.8 Number Square Pattern

### Output

```text
12345
12345
12345
12345
12345
```

### Java code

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

## 13.9 Concentric Number Square

**Difficulty — Advanced**

### Input

```text
n = 4
```

### Output

```text
4 4 4 4 4 4 4
4 3 3 3 3 3 4
4 3 2 2 2 3 4
4 3 2 1 2 3 4
4 3 2 2 2 3 4
4 3 3 3 3 3 4
4 4 4 4 4 4 4
```

### Approach

Calculate the distance of every position from its nearest boundary.

The matrix size is

```java
size = 2 * n - 1;
```

### Java code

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

### Dry run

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

---


# 14. Alphabet Patterns

Alphabet patterns use Java's `char` data type and character arithmetic.

## Understanding character arithmetic

```java
char ch = 'A';

System.out.println(ch);
System.out.println((char) (ch + 1));
System.out.println((char) (ch + 2));
```

### Output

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

## Why use type casting?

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

## 14.1 Increasing Alphabet Triangle

### Output

```text
A
AB
ABC
ABCD
ABCDE
```

### Java code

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

### Dry run

| j | Calculation | Character |
|---:|---|---|
| 1 | 65 + 1 − 1 | A |
| 2 | 65 + 2 − 1 | B |
| 3 | 65 + 3 − 1 | C |
| 4 | 65 + 4 − 1 | D |
| 5 | 65 + 5 − 1 | E |

---

## 14.2 Repeated Alphabet Triangle

### Output

```text
A
BB
CCC
DDDD
EEEEE
```

### Java code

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

### Logic

Use the row number to determine the alphabet.

---

## 14.3 Inverted Alphabet Triangle

### Output

```text
ABCDE
ABCD
ABC
AB
A
```

### Java code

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

## 14.4 Reverse Alphabet Triangle

### Output

```text
A
BA
CBA
DCBA
EDCBA
```

### Java code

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

## 14.5 Continuous Alphabet Triangle

### Output

```text
A
BC
DEF
GHIJ
KLMNO
```

### Java code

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

### Logic

This follows the same approach as Floyd's triangle, using characters.

For inputs exceeding 26 printed characters, use the following expression to restart from `A` after `Z`.

```java
ch = (ch == 'Z') ? 'A' : (char) (ch + 1);
```

---

## 14.6 Alphabet Pyramid

### Output

```text
    A
   ABA
  ABCBA
 ABCDCBA
ABCDEDCBA
```

### Java code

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

---

# 15. Zigzag Pattern

## Problem statement

Print a zigzag structure using stars and spaces.

### Input

```text
n = 13
```

### Output

```text
  *   *   *
 * * * * * *
*   *   *   *
```

## Approach

The traditional three-row zigzag pattern uses modular arithmetic to determine where stars should appear.

### Star positions

| Row | Column positions |
|---:|---|
| 1 | 3, 7, 11 |
| 2 | 2, 4, 6, 8, 10, 12 |
| 3 | 1, 5, 9, 13 |

## Java code

```java
public class Main {
    public static void main(String[] args) {

        int n = 13;

        // Fixed three rows
        for (int i = 1; i <= 3; i++) {

            for (int j = 1; j <= n; j++) {

                // Check zigzag positions
                if ((i + j) % 4 == 0 ||
                    (i == 2 && j % 4 == 0)) {

                    System.out.print("*");

                } else {

                    System.out.print(" ");
                }
            }

            System.out.println();
        }
    }
}
```

## Understanding the condition

### First condition

```java
(i + j) % 4 == 0
```

This creates one set of diagonal star positions.

| i | j | i + j | Remainder | Print |
|---:|---:|---:|---:|---|
| 1 | 3 | 4 | 0 | Star |
| 1 | 7 | 8 | 0 | Star |
| 2 | 2 | 4 | 0 | Star |
| 3 | 1 | 4 | 0 | Star |
| 3 | 5 | 8 | 0 | Star |

### Second condition

```java
i == 2 && j % 4 == 0
```

This prints the additional middle-row stars at columns `4, 8, 12`.

Together, the conditions complete the zigzag shape.

## Complexity

- **Time:** O(n), because the number of rows is fixed at three.
- **Space:** O(1)

---

# 16. Additional Important Placement Patterns

These patterns are useful for improving conditional logic and matrix-based problem-solving.

## 16.1 X Pattern

### Output

```text
*   *
 * *
  *
 * *
*   *
```

### Java code

```java
int n = 5;

for (int i = 1; i <= n; i++) {

    for (int j = 1; j <= n; j++) {

        if (i == j || i + j == n + 1) {
            System.out.print("*");
        } else {
            System.out.print(" ");
        }
    }

    System.out.println();
}
```

### Important formulas

```java
i == j
```

Represents the main diagonal.

```java
i + j == n + 1
```

Represents the secondary diagonal when using one-based indexing.

---

## 16.2 Plus Pattern

### Output

```text
  *
  *
*****
  *
  *
```

### Java code

```java
int n = 5;

int mid = n / 2 + 1;

for (int i = 1; i <= n; i++) {

    for (int j = 1; j <= n; j++) {

        if (i == mid || j == mid) {
            System.out.print("*");
        } else {
            System.out.print(" ");
        }
    }

    System.out.println();
}
```

Use an odd value of `n` for a symmetrical centre.

---

## 16.3 Hollow Right-Angled Triangle

### Output

```text
*
**
* *
*  *
*****
```

### Java code

```java
int n = 5;

for (int i = 1; i <= n; i++) {

    for (int j = 1; j <= i; j++) {

        if (j == 1 || j == i || i == n) {
            System.out.print("*");
        } else {
            System.out.print(" ");
        }
    }

    System.out.println();
}
```

---

## 16.4 Right-Aligned Triangle

### Output

```text
    *
   **
  ***
 ****
*****
```

### Java code

```java
int n = 5;

for (int i = 1; i <= n; i++) {

    // Print spaces
    for (int j = 1; j <= n - i; j++) {
        System.out.print(" ");
    }

    // Print stars
    for (int j = 1; j <= i; j++) {
        System.out.print("*");
    }

    System.out.println();
}
```

---

## 16.5 Hollow Pyramid

### Output

```text
    *
   * *
  *   *
 *     *
*********
```

### Java code

```java
int n = 5;

for (int i = 1; i <= n; i++) {

    for (int j = 1; j <= n - i; j++) {
        System.out.print(" ");
    }

    for (int j = 1; j <= 2 * i - 1; j++) {

        if (j == 1 || j == 2 * i - 1 || i == n) {
            System.out.print("*");
        } else {
            System.out.print(" ");
        }
    }

    System.out.println();
}
```

---

## 16.6 Hourglass Pattern

### Output

```text
*********
 *******
  *****
   ***
    *
   ***
  *****
 *******
*********
```

### Java code

```java
int n = 5;

// Upper half
for (int i = n; i >= 1; i--) {

    for (int j = 1; j <= n - i; j++) {
        System.out.print(" ");
    }

    for (int j = 1; j <= 2 * i - 1; j++) {
        System.out.print("*");
    }

    System.out.println();
}

// Lower half
for (int i = 2; i <= n; i++) {

    for (int j = 1; j <= n - i; j++) {
        System.out.print(" ");
    }

    for (int j = 1; j <= 2 * i - 1; j++) {
        System.out.print("*");
    }

    System.out.println();
}
```

---


# 17. Taking User Input Using Scanner

In placement coding rounds, you may have to take input dynamically.

Use the following structure.

```java
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        // Read number of rows
        int n = sc.nextInt();

        // Validate input
        if (n <= 0) {
            System.out.println("Invalid input");
            sc.close();
            return;
        }

        // Pattern logic
        for (int i = 1; i <= n; i++) {

            for (int j = 1; j <= i; j++) {
                System.out.print("* ");
            }

            System.out.println();
        }

        sc.close();
    }
}
```

### Input

```text
4
```

### Output

```text
*
* *
* * *
* * * *
```

For online coding assessments, follow the exact required input and output format. Avoid additional prompts or error messages unless requested.

---

# 18. Pattern Programming Formula Cheat Sheet

This is one of the most important sections for revision.

| Pattern | Formula or condition |
|---|---|
| Square | `j <= n` |
| Right triangle | `j <= i` |
| Inverted triangle | `j <= n - i + 1` |
| Increasing spaces | `i - 1` |
| Decreasing spaces | `n - i` |
| Pyramid stars | `2 * i - 1` |
| Inverted pyramid stars | `2 * (n - i) + 1` |
| Diamond rows | `2 * n - 1` |
| Butterfly middle spaces | `2 * (n - i)` |
| First row | `i == 1` |
| Last row | `i == n` |
| First column | `j == 1` |
| Last column | `j == n` |
| Main diagonal | `i == j` |
| Secondary diagonal | `i + j == n + 1` |
| Middle position for odd n | `n / 2 + 1` |
| Increasing numbers | `print(j)` |
| Repeated numbers | `print(i)` |
| Binary pattern | `(i + j) % 2` |
| Increasing alphabet | `(char) ('A' + j - 1)` |
| Repeated alphabet | `(char) ('A' + i - 1)` |
| Continuous numbers | `num++` |
| Continuous alphabets | `ch++` |
| Concentric square size | `2 * n - 1` |
| Triangle total elements | `n * (n + 1) / 2` |

These formulas assume one-based indexing unless specified otherwise.

---

# 19. Common Mistakes in Pattern Programming

## Mistake 1 — Using println inside the inner loop

Incorrect

```java
for (int j = 1; j <= 5; j++) {
    System.out.println("*");
}
```

Output

```text
*
*
*
*
*
```

Correct

```java
for (int j = 1; j <= 5; j++) {
    System.out.print("*");
}

System.out.println();
```

Output

```text
*****
```

## Mistake 2 — Using the wrong loop condition

```java
j <= n
```

Prints a fixed number of elements.

```java
j <= i
```

Prints elements according to the current row.

## Mistake 3 — Forgetting type casting

Incorrect

```java
System.out.print('A' + 1);
```

Output

```text
66
```

Correct

```java
System.out.print((char) ('A' + 1));
```

Output

```text
B
```

## Mistake 4 — Resetting the counter

Incorrect for continuous number patterns

```java
for (int i = 1; i <= n; i++) {
    int num = 1;
}
```

Correct

```java
int num = 1;

for (int i = 1; i <= n; i++) {
    // Use and increment num here
}
```

## Mistake 5 — Incorrect spacing

```java
System.out.print("* ");
```

Occupies two character positions.

```java
System.out.print("*");
```

Occupies one character position.

Always maintain consistent spacing when creating symmetrical patterns.

## Mistake 6 — Duplicating the middle row

For diamond and butterfly patterns with a single middle row, use

```java
for (int i = n - 1; i >= 1; i--)
```

## Mistake 7 — Mixing zero-based and one-based indexing

| Indexing | Main diagonal | Secondary diagonal |
|---|---|---|
| Zero-based | `i == j` | `i + j == n - 1` |
| One-based | `i == j` | `i + j == n + 1` |

---

# 20. Frequently Asked Interview Questions

### Q1. What is a nested loop?

A nested loop is a loop written inside another loop. The inner loop executes whenever control reaches it during an outer-loop iteration.

### Q2. Why do we use nested loops in pattern programming?

The outer loop generally controls rows, while the inner loop controls the elements within each row.

### Q3. What is the difference between `print()` and `println()`?

`print()` keeps the cursor on the current line. `println()` moves the cursor to the next line after printing.

### Q4. What is the time complexity of a square pattern?

O(n²), because it prints `n × n` elements.

### Q5. What is the time complexity of a triangular pattern?

O(n²), because the total number of elements is

\[
\frac{n(n+1)}{2}
\]

### Q6. Does every nested loop have O(n²) complexity?

No. Complexity depends on the number of iterations.

```java
for (int i = 1; i <= 3; i++) {
    for (int j = 1; j <= n; j++) {
        System.out.print("*");
    }
}
```

The time complexity is O(n) because the outer loop runs a fixed three times.

### Q7. Why do we use `2 * i - 1` in pyramid patterns?

It generates consecutive odd numbers, allowing every row to increase by two stars while maintaining symmetry.

### Q8. Can we print patterns without nested loops?

Yes. We can use recursion, string repetition or a single loop with mathematical calculations.

Example using Java 11 or later

```java
int n = 5;

for (int i = 1; i <= n; i++) {
    System.out.println("*".repeat(i));
}
```

The total output size is still O(n²).

### Q9. How do you identify hollow pattern conditions?

Identify the positions belonging to the boundaries. Print stars at those positions and spaces everywhere else.

### Q10. How is pattern programming related to DSA?

Pattern programming develops foundational skills used in

- Array traversal
- Matrix traversal
- Two-dimensional arrays
- Recursion
- Mathematical problem-solving
- Coordinate-based problems
- Simulation
- Conditional logic
- Time complexity analysis

---

# 21. Practice Questions for Placements

## Level 1 — Beginner

- [ ] Solid square
- [ ] Solid rectangle
- [ ] Hollow square
- [ ] Hollow rectangle
- [ ] Right-angled triangle
- [ ] Inverted triangle
- [ ] Right-aligned triangle
- [ ] Increasing number triangle
- [ ] Repeated number triangle
- [ ] Increasing alphabet triangle

## Level 2 — Easy to Medium

- [ ] Pyramid pattern
- [ ] Inverted pyramid
- [ ] Hollow triangle
- [ ] Hollow pyramid
- [ ] Diamond pattern
- [ ] Floyd's triangle
- [ ] Binary triangle
- [ ] Reverse number triangle
- [ ] Continuous alphabet triangle
- [ ] Alphabet pyramid
- [ ] X pattern
- [ ] Plus pattern
- [ ] Rhombus pattern
- [ ] Hollow rhombus
- [ ] Palindromic number pyramid

## Level 3 — Medium

- [ ] Hollow diamond
- [ ] Butterfly pattern
- [ ] Hollow butterfly
- [ ] Hourglass pattern
- [ ] Pascal's triangle
- [ ] Zigzag pattern
- [ ] Reverse palindromic pyramid
- [ ] Double-sided arrow
- [ ] Sandglass number pattern
- [ ] Alphabet diamond

## Level 4 — Advanced Logical Patterns

- [ ] Concentric number square
- [ ] Spiral number matrix
- [ ] Snake number matrix
- [ ] Wave pattern
- [ ] Matrix diagonal pattern
- [ ] Hollow hourglass
- [ ] Alphabet spiral matrix
- [ ] Recursive triangle pattern
- [ ] Dynamic zigzag with variable rows
- [ ] Diamond using a single outer loop

---

# 22. Module Completion Checklist

Before moving to the next Java module, make sure you can independently perform the following tasks.

- [ ] Understand nested loops.
- [ ] Identify rows and columns.
- [ ] Calculate leading and middle spaces.
- [ ] Derive star-count formulas.
- [ ] Implement hollow patterns.
- [ ] Use forward and reverse loops.
- [ ] Understand character arithmetic.
- [ ] Implement number and alphabet patterns.
- [ ] Apply modulus operators in patterns.
- [ ] Perform manual dry runs.
- [ ] Calculate time and space complexity.
- [ ] Solve an unfamiliar pattern without memorising its code.

**The main goal of this module is to develop the ability to observe a pattern, derive its mathematical relationship and convert that relationship into Java code independently.**

---

**Next Module — Module 5: Methods in Java**

- Method declaration and calling
- Parameters and arguments
- Return types and return statements
- Static and non-static methods
- Method overloading
- Java pass by value
- Variable arguments (Varargs)
- Recursion fundamentals
