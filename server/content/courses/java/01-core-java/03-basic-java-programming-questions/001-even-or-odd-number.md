---
{
  "schemaVersion": 1,
  "id": "java-core-java-basic-java-programming-questions-even-or-odd-number",
  "slug": "even-or-odd-number",
  "title": "1. Even or Odd Number",
  "order": 1,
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
## 1. Even or Odd Number

This module will help you develop programming logic, problem-solving skills, mathematical understanding, and a strong foundation for DSA and placement coding interviews.

For every programming question, we will cover the following.

- Problem statement
- Concept and mathematical logic
- Input and expected output
- Approach and algorithm
- Java code with detailed comments
- Step-by-step code explanation
- Dry run
- Time and space complexity
- Important interview questions
- Practice variations

### 1.1 Problem Statement

Write a Java program to check whether a given integer is even or odd.

### 1.2 Concept

An even number is a number that is completely divisible by 2.

An odd number is a number that leaves a non-zero remainder when divided by 2.

| Number | Division | Remainder | Result |
|---|---|---|---|
| 10 | 10 / 2 | 0 | Even |
| 15 | 15 / 2 | 1 | Odd |
| 24 | 24 / 2 | 0 | Even |
| 37 | 37 / 2 | 1 | Odd |
| 0 | 0 / 2 | 0 | Even |
| -7 | -7 / 2 | -1 | Odd |

#### Modulus Operator `%`

The modulus operator returns the remainder after division.

```java
10 % 2 = 0
15 % 2 = 1
20 % 3 = 2
17 % 5 = 2
```

### 1.3 Input and Output

**Input**

```text
Enter a number: 15
```

**Output**

```text
Odd Number
```

### 1.4 Algorithm

1. Take an integer from the user.
2. Divide the number by 2 using `%`.
3. Check whether the remainder is zero.
4. If zero, print Even.
5. Otherwise, print Odd.

### 1.5 Java Program

```java
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {

        // Create Scanner object
        Scanner sc = new Scanner(System.in);

        // Take input from user
        System.out.print("Enter a number: ");
        int num = sc.nextInt();

        // Check whether the number is divisible by 2
        if (num % 2 == 0) {

            System.out.println("Even Number");

        } else {

            System.out.println("Odd Number");
        }

        // Close Scanner
        sc.close();
    }
}
```

### 1.6 Code Explanation

#### Part 1 – Import Scanner

```java
import java.util.Scanner;
```

The Scanner class allows us to take input from the user.

#### Part 2 – Create Scanner Object

```java
Scanner sc = new Scanner(System.in);
```

- `Scanner` is a class.
- `sc` is a reference variable.
- `new` creates an object.
- `System.in` represents the standard input stream.

#### Part 3 – Take Input

```java
int num = sc.nextInt();
```

Reads an integer entered by the user and stores it inside `num`.

#### Part 4 – Check Condition

```java
if (num % 2 == 0)
```

Suppose `num = 10`.

```java
10 % 2 == 0
0 == 0
true
```

Therefore, the `if` block executes.

### 1.7 Dry Run

| Step | Operation | Result |
|---|---|---|
| 1 | num = 15 | 15 |
| 2 | 15 % 2 | 1 |
| 3 | 1 == 0 | false |
| 4 | Execute else | Odd Number |

### 1.8 Alternative Approach – Ternary Operator

```java
int num = 15;

String result = (num % 2 == 0) ? "Even" : "Odd";

System.out.println(result);
```

### 1.9 Alternative Approach – Bitwise Operator

```java
int num = 15;

if ((num & 1) == 0) {
    System.out.println("Even");
} else {
    System.out.println("Odd");
}
```

#### How does it work?

Every even integer has its last binary bit equal to `0`.

Every odd integer has its last binary bit equal to `1`.

| Decimal | Binary | Last Bit | Result |
|---|---|---|---|
| 4 | 0100 | 0 | Even |
| 5 | 0101 | 1 | Odd |
| 6 | 0110 | 0 | Even |
| 7 | 0111 | 1 | Odd |

### 1.10 Complexity

- Time Complexity – **O(1)**
- Space Complexity – **O(1)**

### 1.11 Practice Questions

- Print all even numbers from 1 to 100.
- Print all odd numbers from 1 to N.
- Calculate the sum of even numbers.
- Count even and odd numbers in an array.
- Check even or odd without using `%`.
