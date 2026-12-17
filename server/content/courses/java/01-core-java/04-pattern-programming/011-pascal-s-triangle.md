---
{
  "schemaVersion": 1,
  "id": "java-core-java-pattern-programming-pascal-s-triangle",
  "slug": "pascal-s-triangle",
  "title": "11. Pascal's Triangle",
  "order": 11,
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
## 11. Pascal's Triangle

### Problem statement

Print Pascal's triangle, where every interior number is the sum of the two numbers directly above it.

#### Output

```text
    1
   1 1
  1 2 1
 1 3 3 1
1 4 6 4 1
```

### Understanding Pascal's Triangle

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

### Mathematical formula

\[
\binom{n}{r}=\frac{n!}{r!(n-r)!}
\]

We can calculate the next value using the previous value.

\[
C(i,j+1)=C(i,j)\times\frac{i-j}{j+1}
\]

### Java code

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

### Code explanation

#### Part 1 — Why start from zero?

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

#### Part 2 — Initialising the value

```java
long value = 1;
```

Every row starts with one, so we reset the variable at the beginning of each row.

#### Part 3 — Calculating the next number

```java
value = value * (i - j) / (j + 1);
```

This calculates the next binomial coefficient without repeatedly calculating factorials.

### Dry run for `i = 4`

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

### Complexity

- **Time:** O(n²) arithmetic operations.
- **Space:** O(1) with fixed-width integers.

For large inputs, intermediate calculations can overflow `long`. Java's `BigInteger` can handle larger values.

### Related LeetCode questions

- LeetCode 118 — Pascal's Triangle
- LeetCode 119 — Pascal's Triangle II
