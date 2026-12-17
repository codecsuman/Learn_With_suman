---
{
  "schemaVersion": 1,
  "id": "java-core-java-basic-java-programming-questions-module-3-frequently-asked-interview-questions",
  "slug": "module-3-frequently-asked-interview-questions",
  "title": "Module 3 – Frequently Asked Interview Questions",
  "order": 24,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Programming Questions"
  ],
  "role": "lesson",
  "topicGroup": "Basic Java Programming Questions",
  "difficulty": "intermediate"
}
---
## Module 3 – Frequently Asked Interview Questions

### Q1. What is the difference between `/` and `%`?

`/` returns the quotient, while `%` returns the remainder.

```java
17 / 5 = 3

17 % 5 = 2
```

### Q2. Why do we use `num % 10`?

To extract the last decimal digit of a number.

### Q3. Why do we use `num / 10`?

To remove the last decimal digit using integer division.

### Q4. Why do we initialize sum with 0 and factorial with 1?

Zero is the additive identity.

One is the multiplicative identity.

```text
5 + 0 = 5

5 × 1 = 5
```

### Q5. Why store the original number?

Because operations such as repeated division modify the working variable. The original number is required for comparison.

### Q6. Why is 1 not a prime number?

A prime number must have exactly two distinct positive factors. The number 1 has only one.

### Q7. Why is 0 factorial equal to 1?

The factorial recurrence gives

\[
1!=1\times0!
\]

Since `1! = 1`, we get `0! = 1`.

### Q8. What is the difference between `while` and `do-while`?

A while loop checks its condition before execution.

A do-while loop executes once before checking its condition.

### Q9. Why does reversing a number require multiplication by 10?

Multiplication by 10 shifts existing decimal digits one position to the left, allowing a new digit to be appended.

### Q10. What is the difference between iteration and recursion?

| Iteration | Recursion |
|---|---|
| Uses loops | Uses method calls |
| Usually requires less memory | Requires call stack memory |
| Stops when loop condition fails | Stops when base condition is reached |
| Can run indefinitely | Can cause StackOverflowError |

### Q11. Why is the Euclidean algorithm efficient?

It repeatedly reduces the problem using remainders and requires logarithmically many iterations in the worst case.

### Q12. What is integer overflow?

Integer overflow occurs when a mathematical result exceeds the range of an integer data type.

```java
int x = Integer.MAX_VALUE;

System.out.println(x + 1);
```

**Output**

```text
-2147483648
```

### Q13. Does `^` calculate power in Java?

No. It performs bitwise XOR for integer operands.

```java
System.out.println(2 ^ 3);
```

**Output**

```text
1
```

For exponentiation, use

```java
Math.pow(2, 3);
```

### Q14. What is the difference between `break` and `return`?

- `break` exits the nearest enclosing loop or switch.
- `return` exits the current method.

### Q15. What is the difference between a factor and a multiple?

A factor divides a number completely.

A multiple is obtained by multiplying a number by an integer.

```text
Factors of 6 = 1, 2, 3, 6

Positive multiples of 6 = 6, 12, 18, 24...
```
