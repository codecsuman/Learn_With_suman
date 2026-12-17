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

---

# 1. Even or Odd Number

## 1.1 Problem Statement

Write a Java program to check whether a given integer is even or odd.

## 1.2 Concept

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

### Modulus Operator `%`

The modulus operator returns the remainder after division.

```java
10 % 2 = 0
15 % 2 = 1
20 % 3 = 2
17 % 5 = 2
```

## 1.3 Input and Output

**Input**

```text
Enter a number: 15
```

**Output**

```text
Odd Number
```

## 1.4 Algorithm

1. Take an integer from the user.
2. Divide the number by 2 using `%`.
3. Check whether the remainder is zero.
4. If zero, print Even.
5. Otherwise, print Odd.

## 1.5 Java Program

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

## 1.6 Code Explanation

### Part 1 – Import Scanner

```java
import java.util.Scanner;
```

The Scanner class allows us to take input from the user.

### Part 2 – Create Scanner Object

```java
Scanner sc = new Scanner(System.in);
```

- `Scanner` is a class.
- `sc` is a reference variable.
- `new` creates an object.
- `System.in` represents the standard input stream.

### Part 3 – Take Input

```java
int num = sc.nextInt();
```

Reads an integer entered by the user and stores it inside `num`.

### Part 4 – Check Condition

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

## 1.7 Dry Run

| Step | Operation | Result |
|---|---|---|
| 1 | num = 15 | 15 |
| 2 | 15 % 2 | 1 |
| 3 | 1 == 0 | false |
| 4 | Execute else | Odd Number |

## 1.8 Alternative Approach – Ternary Operator

```java
int num = 15;

String result = (num % 2 == 0) ? "Even" : "Odd";

System.out.println(result);
```

## 1.9 Alternative Approach – Bitwise Operator

```java
int num = 15;

if ((num & 1) == 0) {
    System.out.println("Even");
} else {
    System.out.println("Odd");
}
```

### How does it work?

Every even integer has its last binary bit equal to `0`.

Every odd integer has its last binary bit equal to `1`.

| Decimal | Binary | Last Bit | Result |
|---|---|---|---|
| 4 | 0100 | 0 | Even |
| 5 | 0101 | 1 | Odd |
| 6 | 0110 | 0 | Even |
| 7 | 0111 | 1 | Odd |

## 1.10 Complexity

- Time Complexity – **O(1)**
- Space Complexity – **O(1)**

## 1.11 Practice Questions

- Print all even numbers from 1 to 100.
- Print all odd numbers from 1 to N.
- Calculate the sum of even numbers.
- Count even and odd numbers in an array.
- Check even or odd without using `%`.

---

# 2. Prime Number

## 2.1 Problem Statement

Write a Java program to check whether a given number is prime.

## 2.2 Concept

A prime number is a positive integer greater than 1 that has exactly two positive factors.

- 1
- The number itself

| Number | Factors | Result |
|---|---|---|
| 1 | 1 | Neither prime nor composite |
| 2 | 1, 2 | Prime |
| 3 | 1, 3 | Prime |
| 4 | 1, 2, 4 | Composite |
| 5 | 1, 5 | Prime |
| 7 | 1, 7 | Prime |
| 9 | 1, 3, 9 | Composite |
| 11 | 1, 11 | Prime |

**Important points**

- 2 is the smallest prime number.
- 2 is the only even prime number.
- 0 and 1 are not prime.
- Negative numbers are not prime.

## 2.3 Brute Force Approach

Check divisibility from 2 to `num - 1`.

```java
int num = 17;
boolean isPrime = num > 1;

for (int i = 2; i < num; i++) {

    if (num % i == 0) {
        isPrime = false;
        break;
    }
}

System.out.println(isPrime);
```

Time Complexity – **O(n)**

## 2.4 Optimal Approach

We only need to check divisibility up to the square root of the number.

### Why square root?

Consider the number 36.

| First Factor | Second Factor |
|---|---|
| 1 | 36 |
| 2 | 18 |
| 3 | 12 |
| 4 | 9 |
| 6 | 6 |

After 6, the factor pairs repeat in reverse order.

\[
\sqrt{36}=6
\]

If a number is composite, at least one factor in a non-trivial factor pair must be less than or equal to its square root.

Therefore, checking up to the square root is sufficient.

## 2.5 Java Program

```java
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Enter a number: ");
        int num = sc.nextInt();

        // Initially assume the number is prime
        boolean isPrime = true;

        // Numbers less than 2 are not prime
        if (num <= 1) {
            isPrime = false;
        }

        // Check divisibility up to square root
        for (int i = 2; i <= num / i; i++) {

            // If a factor is found
            if (num % i == 0) {

                isPrime = false;

                // Stop checking further
                break;
            }
        }

        if (isPrime) {
            System.out.println("Prime Number");
        } else {
            System.out.println("Not a Prime Number");
        }

        sc.close();
    }
}
```

## 2.6 Code Explanation

### Boolean Variable

```java
boolean isPrime = true;
```

We initially assume that the number is prime.

If we find any additional factor, we change the value to `false`.

### Loop Condition

```java
for (int i = 2; i <= num / i; i++)
```

For positive numbers, this checks the same mathematical boundary as the following condition.

```java
i * i <= num
```

Using `i <= num / i` avoids integer overflow when multiplying large integers.

### Divisibility Check

```java
if (num % i == 0)
```

If the remainder is zero, a factor has been found.

### Break Statement

```java
break;
```

Once we find a factor, we already know the number is composite. Further iterations are unnecessary.

## 2.7 Dry Run

Consider `num = 17`.

| i | 17 / i | Loop Condition | 17 % i | isPrime |
|---|---|---|---|---|
| 2 | 8 | true | 1 | true |
| 3 | 5 | true | 2 | true |
| 4 | 4 | true | 1 | true |
| 5 | 3 | false | — | true |

**Output**

```text
Prime Number
```

Consider `num = 15`.

| i | 15 % i | Action |
|---|---|---|
| 2 | 1 | Continue |
| 3 | 0 | Set false and break |

**Output**

```text
Not a Prime Number
```

## 2.8 Complexity

| Approach | Time | Space |
|---|---|---|
| Brute force | O(n) | O(1) |
| Square root | O(√n) | O(1) |

## 2.9 Interview Questions

- Why is 1 not a prime number?
- Why do we check only up to √n?
- Why do we use `break`?
- Can we skip even divisors after checking 2?
- What is the Sieve of Eratosthenes?

---

# 3. Prime Numbers Within a Range

## 3.1 Problem Statement

Print all prime numbers between two given integers, including both endpoints.

**Input**

```text
Start = 10
End = 30
```

**Output**

```text
11 13 17 19 23 29
```

## 3.2 Approach

- Take the starting and ending numbers.
- Visit every number within the range.
- Check whether each number is prime.
- Print the number if it is prime.

## 3.3 Java Program

```java
import java.util.Scanner;

public class Main {

    // Method to check prime number
    public static boolean isPrime(int num) {

        if (num <= 1) {
            return false;
        }

        for (int i = 2; i <= num / i; i++) {

            if (num % i == 0) {
                return false;
            }
        }

        return true;
    }

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Enter starting number: ");
        int start = sc.nextInt();

        System.out.print("Enter ending number: ");
        int end = sc.nextInt();

        // Check every number in the range
        for (long i = start; i <= end; i++) {

            if (isPrime((int) i)) {

                System.out.print(i + " ");
            }
        }

        sc.close();
    }
}
```

## 3.4 Code Explanation

```java
public static boolean isPrime(int num)
```

This method receives an integer and returns a boolean value.

- `true` means prime.
- `false` means not prime.

```java
if (isPrime((int) i))
```

The current number is passed to the method. If it returns `true`, the number is printed.

The outer counter uses `long` so that incrementing beyond `Integer.MAX_VALUE` safely terminates the loop.

## 3.5 Dry Run

Consider the range 10 to 15.

| Number | isPrime() | Action |
|---|---|---|
| 10 | false | Skip |
| 11 | true | Print |
| 12 | false | Skip |
| 13 | true | Print |
| 14 | false | Skip |
| 15 | false | Skip |

**Output**

```text
11 13
```

## 3.6 Complexity

For a range containing `k` numbers with a positive upper bound `R`.

- Time Complexity – **O(k√R)**
- Space Complexity – **O(1)**

### Advanced Approach

For finding all primes from 1 to a large number N, learn the **Sieve of Eratosthenes**.

- Time Complexity – O(n log log n)
- Space Complexity – O(n)

## 3.7 Practice Questions

- Count prime numbers within a range.
- Find the sum of prime numbers.
- Find the first N prime numbers.
- Find the Nth prime number.
- Find twin prime numbers.
- LeetCode 204 – Count Primes.

---

# 4. Factorial of a Number

## 4.1 Concept

The factorial of a non-negative integer is the product of all positive integers from 1 to that number.

It is represented using `!`.

\[
n!=n\times(n-1)\times(n-2)\times\dots\times1
\]

For example,

\[
5!=5\times4\times3\times2\times1=120
\]

| Number | Factorial |
|---|---|
| 0 | 1 |
| 1 | 1 |
| 2 | 2 |
| 3 | 6 |
| 4 | 24 |
| 5 | 120 |
| 6 | 720 |
| 7 | 5040 |

## 4.2 Java Program – Iterative Approach

```java
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Enter a number: ");
        int num = sc.nextInt();

        // Initialize factorial with 1
        long fact = 1;

        if (num < 0) {

            System.out.println("Factorial is undefined");

        } else if (num > 20) {

            System.out.println("Result exceeds long range");

        } else {

            // Multiply numbers from 1 to num
            for (int i = 1; i <= num; i++) {

                fact = fact * i;
            }

            System.out.println("Factorial = " + fact);
        }

        sc.close();
    }
}
```

## 4.3 Code Explanation

```java
long fact = 1;
```

We initialize factorial with 1 because multiplying any number by 1 preserves its value.

If we initialize it with zero,

```java
0 * 1 = 0
0 * 2 = 0
0 * 3 = 0
```

The result will always remain zero.

```java
fact = fact * i;
```

Multiplies the previous result by the current value of `i`.

This can also be written as

```java
fact *= i;
```

## 4.4 Dry Run

Consider `num = 5`.

| i | Previous fact | Calculation | Updated fact |
|---|---|---|---|
| 1 | 1 | 1 × 1 | 1 |
| 2 | 1 | 1 × 2 | 2 |
| 3 | 2 | 2 × 3 | 6 |
| 4 | 6 | 6 × 4 | 24 |
| 5 | 24 | 24 × 5 | 120 |

**Output**

```text
Factorial = 120
```

## 4.5 Recursive Approach

```java
public static long factorial(int n) {

    if (n < 0 || n > 20) {
        throw new IllegalArgumentException("Use 0 to 20");
    }

    // Base condition
    if (n == 0 || n == 1) {
        return 1;
    }

    // Recursive call
    return n * factorial(n - 1);
}
```

### Recursion Dry Run

```text
factorial(5)
= 5 × factorial(4)
= 5 × 4 × factorial(3)
= 5 × 4 × 3 × factorial(2)
= 5 × 4 × 3 × 2 × factorial(1)
= 5 × 4 × 3 × 2 × 1
= 120
```

## 4.6 Complexity

| Approach | Time | Auxiliary Space |
|---|---|---|
| Iterative | O(n) | O(1) |
| Recursive | O(n) | O(n) |

## 4.7 Important Interview Points

- `0! = 1`.
- The largest factorial that fits in an `int` is `12!`.
- The largest factorial that fits in a `long` is `20!`.
- Use `BigInteger` for larger factorials.
- Recursion requires stack memory.

---

# 5. Fibonacci Series

## 5.1 Concept

The Fibonacci series is a sequence where every number is the sum of the previous two numbers.

```text
0 1 1 2 3 5 8 13 21 34 55 89
```

### Mathematical Formula

\[
F(n)=F(n-1)+F(n-2)
\]

Where,

\[
F(0)=0,\quad F(1)=1
\]

| Position (zero-based) | Calculation | Value |
|---|---|---|
| 0 | Initial value | 0 |
| 1 | Initial value | 1 |
| 2 | 0 + 1 | 1 |
| 3 | 1 + 1 | 2 |
| 4 | 1 + 2 | 3 |
| 5 | 2 + 3 | 5 |
| 6 | 3 + 5 | 8 |

## 5.2 Java Program

```java
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Enter number of terms: ");
        int n = sc.nextInt();

        long first = 0;
        long second = 1;

        if (n < 0 || n > 93) {

            System.out.println("Enter 0 to 93 terms");

        } else {

            for (int i = 0; i < n; i++) {

                // Print current Fibonacci number
                System.out.print(first + " ");

                // Avoid calculating beyond long range
                if (i < n - 2) {

                    long next = first + second;

                    first = second;
                    second = next;

                } else {
                    first = second;
                }
            }
        }

        sc.close();
    }
}
```

## 5.3 Understand the Main Logic

The most important part of Fibonacci programming is updating the variables.

```java
long next = first + second;

first = second;

second = next;
```

Suppose,

```java
first = 2;
second = 3;
```

### Step 1

```java
next = first + second;
```

```text
next = 2 + 3 = 5
```

### Step 2

```java
first = second;
```

```text
first = 3
```

### Step 3

```java
second = next;
```

```text
second = 5
```

Now the next iteration will calculate `3 + 5`.

## 5.4 Dry Run

Consider the first seven terms.

| Iteration | First | Second | Printed |
|---|---|---|---|
| 1 | 0 | 1 | 0 |
| 2 | 1 | 1 | 1 |
| 3 | 1 | 2 | 1 |
| 4 | 2 | 3 | 2 |
| 5 | 3 | 5 | 3 |
| 6 | 5 | 8 | 5 |
| 7 | 8 | 8 | 8 |

**Output**

```text
0 1 1 2 3 5 8
```

The final iteration only prints the remaining value.

## 5.5 Recursive Fibonacci

```java
public static long fibonacci(int n) {

    if (n < 0) {
        throw new IllegalArgumentException();
    }

    if (n <= 1) {
        return n;
    }

    return fibonacci(n - 1) + fibonacci(n - 2);
}
```

This version is useful for learning recursion. It repeats calculations and becomes very slow for larger inputs.

## 5.6 Complexity

| Approach | Time | Space |
|---|---|---|
| Iterative | O(n) | O(1) |
| Basic recursion | O(2ⁿ) upper bound | O(n) |
| Memoization | O(n) | O(n) |
| Fast doubling | O(log n) arithmetic steps | O(log n) recursive stack |

## 5.7 Practice Questions

- Find the Nth Fibonacci number.
- Find the sum of Fibonacci numbers.
- Print Fibonacci numbers within a range.
- Check whether a number belongs to the Fibonacci series.
- LeetCode 509 – Fibonacci Number.
- LeetCode 70 – Climbing Stairs.

---

# Important Concept Before Questions 6–12

## How to Extract Digits from a Number

This is one of the most important concepts in basic Java programming.

Suppose,

```java
int num = 1234;
```

### Operation 1 – Extract Last Digit

```java
int digit = num % 10;
```

```text
1234 % 10 = 4
```

### Operation 2 – Remove Last Digit

```java
num = num / 10;
```

```text
1234 / 10 = 123
```

Java integer division removes the fractional part.

### Operation 3 – Repeat Until Zero

```java
while (num > 0) {

    int digit = num % 10;

    System.out.println(digit);

    num = num / 10;
}
```

### Dry Run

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

### Remember These Three Statements

```java
int digit = num % 10;     // Extract last digit

num = num / 10;           // Remove last digit

reverse = reverse * 10 + digit;  // Append digit
```

These operations are used in Armstrong, palindrome, reverse number, sum of digits, count digits and strong number problems.

---

# 6. Armstrong Number

## 6.1 Concept

An Armstrong number is a non-negative integer that is equal to the sum of its digits, each raised to the power of the total number of digits.

### Example 1 – 153

Total digits = 3.

\[
153=1^3+5^3+3^3
\]

\[
=1+125+27=153
\]

Therefore, 153 is an Armstrong number.

### Example 2 – 9474

Total digits = 4.

\[
9^4+4^4+7^4+4^4
\]

\[
=6561+256+2401+256=9474
\]

### Examples

```text
0, 1, 2, 3, 4, 5, 6, 7, 8, 9,
153, 370, 371, 407, 1634, 8208, 9474
```

## 6.2 Algorithm

1. Store the original number.
2. Count the total digits.
3. Extract each digit.
4. Calculate the digit raised to the total digit count.
5. Add the result to a sum.
6. Compare the sum with the original number.

## 6.3 Java Program

```java
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Enter a number: ");
        int num = sc.nextInt();

        if (num < 0) {
            System.out.println("Not an Armstrong Number");
            sc.close();
            return;
        }

        int original = num;

        // Count digits
        int count = String.valueOf(num).length();

        long sum = 0;

        while (num > 0) {

            // Extract last digit
            int digit = num % 10;

            // Calculate digit raised to count
            long power = 1;

            for (int i = 1; i <= count; i++) {
                power *= digit;
            }

            // Add calculated power
            sum += power;

            // Remove last digit
            num /= 10;
        }

        // Compare original number with sum
        if (sum == original) {

            System.out.println("Armstrong Number");

        } else {

            System.out.println("Not an Armstrong Number");
        }

        sc.close();
    }
}
```

## 6.4 Code Explanation

```java
int original = num;
```

The value of `num` changes during the loop. We save its original value for the final comparison.

```java
int count = String.valueOf(num).length();
```

Converts the number into a string and calculates its length.

```java
long power = 1;
```

Stores the power of the current digit.

```java
power *= digit;
```

Repeated multiplication calculates the required power.

## 6.5 Dry Run

Consider `num = 153`.

| num | Digit | Power | Sum | Remaining num |
|---|---|---|---|---|
| 153 | 3 | 3³ = 27 | 27 | 15 |
| 15 | 5 | 5³ = 125 | 152 | 1 |
| 1 | 1 | 1³ = 1 | 153 | 0 |

```text
original = 153
sum = 153

Armstrong Number
```

## 6.6 Complexity

For `d` digits:

- Time Complexity – **O(d²)**
- Auxiliary Space – **O(d)** because of string conversion.

## 6.7 Practice Questions

- Print Armstrong numbers between 1 and 10000.
- Count Armstrong numbers within a range.
- Check Armstrong numbers without string conversion.
- Check Armstrong numbers using a separate power method.

---

# 7. Palindrome Number

## 7.1 Concept

A palindrome number remains the same when its digits are reversed.

| Original | Reverse | Result |
|---|---|---|
| 121 | 121 | Palindrome |
| 123 | 321 | Not palindrome |
| 1221 | 1221 | Palindrome |
| 1001 | 1001 | Palindrome |
| 10 | 1 | Not palindrome |
| -121 | — | Not palindrome |

## 7.2 Java Program

```java
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Enter a number: ");
        int num = sc.nextInt();

        // Preserve original number
        int original = num;

        long reverse = 0;

        while (num > 0) {

            // Extract last digit
            int digit = num % 10;

            // Append digit to reverse
            reverse = reverse * 10 + digit;

            // Remove last digit
            num /= 10;
        }

        // Compare reversed and original number
        if (original == reverse) {

            System.out.println("Palindrome Number");

        } else {

            System.out.println("Not a Palindrome Number");
        }

        sc.close();
    }
}
```

## 7.3 Most Important Logic

```java
reverse = reverse * 10 + digit;
```

Suppose,

```java
reverse = 12;
digit = 3;
```

We want to create `123`.

```text
12 × 10 = 120

120 + 3 = 123
```

Multiplying by 10 creates space for the next digit.

## 7.4 Dry Run

Consider `num = 121`.

| num | Digit | Previous Reverse | Calculation | New Reverse |
|---|---|---|---|---|
| 121 | 1 | 0 | 0 × 10 + 1 | 1 |
| 12 | 2 | 1 | 1 × 10 + 2 | 12 |
| 1 | 1 | 12 | 12 × 10 + 1 | 121 |

```text
Original = 121
Reverse = 121

Palindrome Number
```

## 7.5 Complexity

- Time Complexity – **O(d)**
- Space Complexity – **O(1)**

Here `d` represents the number of digits.

## 7.6 Practice Questions

- LeetCode 9 – Palindrome Number.
- Check palindrome without converting to a string.
- Check palindrome by reversing only half of the number.
- Print palindrome numbers within a range.
- Check whether a string is a palindrome.

---

# 8. Reverse a Number

## 8.1 Problem Statement

Reverse the digits of a given integer.

| Input | Output |
|---|---|
| 1234 | 4321 |
| 9876 | 6789 |
| 1200 | 21 |
| -123 | -321 |
| 0 | 0 |

## 8.2 Java Program

```java
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Enter a number: ");
        int num = sc.nextInt();

        long reverse = 0;

        while (num != 0) {

            // Extract last digit
            int digit = num % 10;

            // Add digit to reversed number
            reverse = reverse * 10 + digit;

            // Remove last digit
            num /= 10;
        }

        System.out.println("Reversed Number = " + reverse);

        sc.close();
    }
}
```

## 8.3 Why Use `num != 0`?

```java
while (num != 0)
```

This condition supports both positive and negative integers.

For example,

```java
-123 % 10 = -3
-123 / 10 = -12
```

The negative sign is preserved automatically.

## 8.4 Dry Run

Consider `num = 1234`.

| Iteration | num | Digit | Reverse | Updated num |
|---|---|---|---|---|
| 1 | 1234 | 4 | 4 | 123 |
| 2 | 123 | 3 | 43 | 12 |
| 3 | 12 | 2 | 432 | 1 |
| 4 | 1 | 1 | 4321 | 0 |

**Output**

```text
Reversed Number = 4321
```

## 8.5 Integer Overflow

Reversing an integer can produce a result larger than the maximum `int` value.

For example,

```text
1534236469 → 9646324351
```

The program uses `long` to safely store the reversed value of any Java `int`.

## 8.6 Complexity

- Time Complexity – **O(d)**
- Space Complexity – **O(1)**

## 8.7 Practice Questions

- LeetCode 7 – Reverse Integer.
- Reverse a number using recursion.
- Reverse a number using StringBuilder.
- Reverse a number with overflow checking.

---

# 9. Sum of Digits

## 9.1 Problem Statement

Calculate the sum of all digits of an integer.

**Input**

```text
12345
```

**Calculation**

```text
1 + 2 + 3 + 4 + 5 = 15
```

## 9.2 Java Program

```java
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Enter a number: ");
        int input = sc.nextInt();

        // Convert to positive long safely
        long num = Math.abs((long) input);

        int sum = 0;

        while (num > 0) {

            // Extract last digit
            int digit = (int) (num % 10);

            // Add digit to sum
            sum = sum + digit;

            // Remove last digit
            num /= 10;
        }

        System.out.println("Sum of digits = " + sum);

        sc.close();
    }
}
```

## 9.3 Code Explanation

```java
int sum = 0;
```

Addition starts from zero because adding zero preserves the existing number.

```java
sum = sum + digit;
```

Adds the extracted digit to the previous sum.

```java
long num = Math.abs((long) input);
```

Handles negative integers, including `Integer.MIN_VALUE`, by converting to `long` before taking the absolute value.

## 9.4 Dry Run

Consider `num = 12345`.

| num | Digit | Previous Sum | Updated Sum |
|---|---|---|---|
| 12345 | 5 | 0 | 5 |
| 1234 | 4 | 5 | 9 |
| 123 | 3 | 9 | 12 |
| 12 | 2 | 12 | 14 |
| 1 | 1 | 14 | 15 |

**Output**

```text
Sum of digits = 15
```

## 9.5 Complexity

- Time Complexity – **O(d)**
- Space Complexity – **O(1)**

## 9.6 Practice Questions

- Find the product of digits.
- Find the sum of even digits.
- Find the sum of odd digits.
- Find the difference between even and odd digit sums.
- Repeatedly calculate the sum until a single digit remains.
- LeetCode 258 – Add Digits.

---

# 10. Count Digits

## 10.1 Problem Statement

Count the total number of digits in an integer.

| Input | Output |
|---|---|
| 12345 | 5 |
| 100 | 3 |
| 7 | 1 |
| 0 | 1 |
| -1234 | 4 |

## 10.2 Java Program

```java
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Enter a number: ");
        int num = sc.nextInt();

        int count = 0;

        do {

            // Increase digit count
            count++;

            // Remove last digit
            num /= 10;

        } while (num != 0);

        System.out.println("Total digits = " + count);

        sc.close();
    }
}
```

## 10.3 Why Use a Do-While Loop?

Consider the input `0`.

With a normal while loop,

```java
while (num != 0)
```

The loop would never execute, and the count would remain zero.

However, `0` contains one digit.

A do-while loop executes at least once, which handles this case automatically.

## 10.4 Dry Run

Consider `num = 1234`.

| Iteration | num | count | Updated num |
|---|---|---|---|
| 1 | 1234 | 1 | 123 |
| 2 | 123 | 2 | 12 |
| 3 | 12 | 3 | 1 |
| 4 | 1 | 4 | 0 |

## 10.5 Alternative Approach – String Conversion

```java
int num = -12345;

int count = String.valueOf(Math.abs((long) num)).length();

System.out.println(count);
```

## 10.6 Alternative Approach – Logarithm

For positive integers,

\[
Digits=\lfloor\log_{10}(n)\rfloor+1
\]

```java
int num = 12345;

int count = (int) Math.log10(num) + 1;

System.out.println(count);
```

Handle zero and negative numbers separately when using this approach. Floating-point precision also makes the division approach preferable for general integer counting.

## 10.7 Complexity

| Approach | Time | Space |
|---|---|---|
| Division | O(d) | O(1) |
| String conversion | O(d) | O(d) |
| Logarithm for fixed-width integers | O(1) | O(1) |

---

# 11. Perfect Number

## 11.1 Concept

A perfect number is a positive integer equal to the sum of its positive factors excluding itself.

### Example 1 – 6

Factors of 6:

```text
1, 2, 3, 6
```

Exclude 6.

```text
1 + 2 + 3 = 6
```

Therefore, 6 is a perfect number.

### Example 2 – 28

```text
1 + 2 + 4 + 7 + 14 = 28
```

### Examples of Perfect Numbers

```text
6, 28, 496, 8128
```

## 11.2 Java Program

```java
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Enter a number: ");
        int num = sc.nextInt();

        long sum = 0;

        // Check factors excluding the number itself
        for (int i = 1; i <= num / 2; i++) {

            if (num % i == 0) {

                // Add proper factor
                sum += i;
            }
        }

        if (num > 0 && sum == num) {

            System.out.println("Perfect Number");

        } else {

            System.out.println("Not a Perfect Number");
        }

        sc.close();
    }
}
```

## 11.3 Why Check Until `num / 2`?

For any positive integer greater than 1, its largest proper positive factor cannot exceed half of the number.

For example,

```text
Number = 28

Largest proper factor = 14
```

Therefore, checking beyond 14 is unnecessary.

## 11.4 Dry Run

Consider `num = 6`.

| i | 6 % i | Factor? | Sum |
|---|---|---|---|
| 1 | 0 | Yes | 1 |
| 2 | 0 | Yes | 3 |
| 3 | 0 | Yes | 6 |

```text
sum == num
6 == 6

Perfect Number
```

## 11.5 Optimized Approach

```java
public static boolean isPerfect(int num) {

    if (num <= 1) {
        return false;
    }

    long sum = 1;

    for (int i = 2; i <= num / i; i++) {

        if (num % i == 0) {

            sum += i;

            // Add corresponding factor
            if (i != num / i) {
                sum += num / i;
            }
        }
    }

    return sum == num;
}
```

The second condition prevents counting the square root twice.

## 11.6 Complexity

| Approach | Time | Space |
|---|---|---|
| Basic | O(n) | O(1) |
| Optimized | O(√n) | O(1) |

**Related problem:** LeetCode 507 – Perfect Number.

---

# 12. Strong Number

## 12.1 Concept

A strong number is a non-negative integer equal to the sum of the factorials of its digits.

### Example – 145

\[
145=1!+4!+5!
\]

\[
=1+24+120=145
\]

Therefore, 145 is a strong number.

### Examples

```text
1, 2, 145, 40585
```

## 12.2 Java Program

```java
import java.util.Scanner;

public class Main {

    // Calculate factorial of a digit
    public static int factorial(int digit) {

        int fact = 1;

        for (int i = 1; i <= digit; i++) {

            fact *= i;
        }

        return fact;
    }

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Enter a number: ");
        int num = sc.nextInt();

        if (num < 0) {
            System.out.println("Not a Strong Number");
            sc.close();
            return;
        }

        int original = num;
        int sum = 0;

        do {

            // Extract last digit
            int digit = num % 10;

            // Add factorial of digit
            sum += factorial(digit);

            // Remove last digit
            num /= 10;

        } while (num > 0);

        if (sum == original) {

            System.out.println("Strong Number");

        } else {

            System.out.println("Not a Strong Number");
        }

        sc.close();
    }
}
```

## 12.3 Dry Run

Consider `num = 145`.

| num | Digit | Factorial | Sum |
|---|---|---|---|
| 145 | 5 | 120 | 120 |
| 14 | 4 | 24 | 144 |
| 1 | 1 | 1 | 145 |

**Output**

```text
Strong Number
```

## 12.4 Optimized Approach

There are only 10 possible decimal digits. We can store the factorials in an array.

```java
int[] fact = {
    1,       // 0!
    1,       // 1!
    2,       // 2!
    6,       // 3!
    24,      // 4!
    120,     // 5!
    720,     // 6!
    5040,    // 7!
    40320,   // 8!
    362880   // 9!
};
```

Then use

```java
sum += fact[digit];
```

This avoids recalculating factorials for repeated digits.

## 12.5 Complexity

- Time Complexity – **O(d)** because each digit is at most 9.
- Space Complexity – **O(1)**

## 12.6 Armstrong vs Perfect vs Strong Number

| Property | Armstrong | Perfect | Strong |
|---|---|---|---|
| Operation | Power | Factor sum | Factorial |
| Works with | Digits | Proper factors | Digits |
| Example | 153 | 6 | 145 |
| Calculation | 1³ + 5³ + 3³ | 1 + 2 + 3 | 1! + 4! + 5! |

---

# 13. GCD and HCF

## 13.1 Concept

GCD stands for **Greatest Common Divisor**.

HCF stands for **Highest Common Factor**.

Both represent the same mathematical concept.

It is the largest positive integer that divides both given integers completely, assuming at least one is non-zero.

### Example

```text
a = 12
b = 18
```

Factors of 12:

```text
1, 2, 3, 4, 6, 12
```

Factors of 18:

```text
1, 2, 3, 6, 9, 18
```

Common factors:

```text
1, 2, 3, 6
```

Greatest common factor:

```text
6
```

## 13.2 Brute Force Approach

For positive inputs,

```java
int a = 12;
int b = 18;

int gcd = 1;

for (int i = 1; i <= Math.min(a, b); i++) {

    if (a % i == 0 && b % i == 0) {

        gcd = i;
    }
}

System.out.println(gcd);
```

Time Complexity – O(min(a, b))

## 13.3 Optimal Approach – Euclidean Algorithm

The Euclidean algorithm uses the following property.

\[
GCD(a,b)=GCD(b,a\bmod b)
\]

Repeat this process until `b` becomes zero.

## 13.4 Java Program

```java
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Enter first number: ");
        long a = Math.abs((long) sc.nextInt());

        System.out.print("Enter second number: ");
        long b = Math.abs((long) sc.nextInt());

        // Euclidean Algorithm
        while (b != 0) {

            // Calculate remainder
            long remainder = a % b;

            // Move b into a
            a = b;

            // Move remainder into b
            b = remainder;
        }

        System.out.println("GCD = " + a);

        sc.close();
    }
}
```

## 13.5 Code Explanation

```java
long remainder = a % b;
```

Calculates the remainder.

```java
a = b;
```

Moves the second number into the first variable.

```java
b = remainder;
```

Stores the remainder as the new second number.

This continues until the remainder becomes zero.

## 13.6 Dry Run

Consider `a = 48`, `b = 18`.

| Iteration | a | b | a % b | New a | New b |
|---|---|---|---|---|---|
| 1 | 48 | 18 | 12 | 18 | 12 |
| 2 | 18 | 12 | 6 | 12 | 6 |
| 3 | 12 | 6 | 0 | 6 | 0 |

**Output**

```text
GCD = 6
```

## 13.7 Recursive Approach

For non-negative inputs,

```java
public static long gcd(long a, long b) {

    if (b == 0) {
        return a;
    }

    return gcd(b, a % b);
}
```

## 13.8 Complexity

| Approach | Time | Space |
|---|---|---|
| Brute force | O(min(a,b)) | O(1) |
| Euclidean iterative | O(log min(a,b)) | O(1) |
| Euclidean recursive | O(log min(a,b)) | O(log min(a,b)) |

The logarithmic bounds apply when both inputs are positive.

## 13.9 Important Edge Cases

| Input | GCD |
|---|---|
| 12, 18 | 6 |
| 5, 7 | 1 |
| 0, 10 | 10 |
| 20, 20 | 20 |
| -12, 18 | 6 |
| 0, 0 | 0 by programming convention |

## 13.10 Practice Questions

- Find GCD of three numbers.
- Find GCD of an array.
- Check whether two numbers are coprime.
- Find GCD using recursion.
- LeetCode 1979 – Find Greatest Common Divisor of Array.

---

# 14. LCM

## 14.1 Concept

LCM stands for **Least Common Multiple**.

For two positive integers, it is the smallest positive number that is completely divisible by both numbers.

### Example

```text
a = 4
b = 6
```

Multiples of 4:

```text
4, 8, 12, 16, 20, 24
```

Multiples of 6:

```text
6, 12, 18, 24
```

Smallest common multiple:

```text
12
```

## 14.2 Mathematical Formula

\[
LCM(a,b)=\frac{|a\times b|}{GCD(a,b)}
\]

For non-zero inputs,

\[
GCD(a,b)\times LCM(a,b)=|a\times b|
\]

## 14.3 Java Program

```java
import java.util.Scanner;

public class Main {

    public static long gcd(long a, long b) {

        while (b != 0) {

            long temp = a % b;

            a = b;

            b = temp;
        }

        return a;
    }

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Enter first number: ");
        long a = Math.abs((long) sc.nextInt());

        System.out.print("Enter second number: ");
        long b = Math.abs((long) sc.nextInt());

        long lcm;

        if (a == 0 || b == 0) {

            lcm = 0;

        } else {

            // Divide before multiplication
            lcm = (a / gcd(a, b)) * b;
        }

        System.out.println("LCM = " + lcm);

        sc.close();
    }
}
```

## 14.4 Why Divide Before Multiplication?

```java
lcm = (a / gcd(a, b)) * b;
```

Dividing first reduces the size of the intermediate value and helps prevent overflow.

## 14.5 Dry Run

```text
a = 12
b = 18

GCD = 6

LCM = (12 / 6) × 18

LCM = 2 × 18

LCM = 36
```

## 14.6 Complexity

For positive inputs,

- Time Complexity – **O(log min(a,b))**
- Space Complexity – **O(1)**

## 14.7 GCD vs LCM

| GCD | LCM |
|---|---|
| Greatest common divisor | Least common multiple |
| Based on factors | Based on multiples |
| GCD(12,18) = 6 | LCM(12,18) = 36 |
| Used for simplifying fractions | Used for finding common intervals |

---

# 15. Leap Year

## 15.1 Concept

A leap year contains 366 days, with 29 days in February.

A normal year contains 365 days.

### Gregorian Calendar Rules

A year is a leap year if either of these conditions is satisfied.

- It is divisible by 400.
- It is divisible by 4 and is not divisible by 100.

## 15.2 Examples

| Year | Divisible by 4 | Divisible by 100 | Divisible by 400 | Leap Year |
|---|---|---|---|---|
| 2024 | Yes | No | No | Yes |
| 2025 | No | No | No | No |
| 1900 | Yes | Yes | No | No |
| 2000 | Yes | Yes | Yes | Yes |
| 2100 | Yes | Yes | No | No |
| 2400 | Yes | Yes | Yes | Yes |

## 15.3 Java Program

```java
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Enter a year: ");
        int year = sc.nextInt();

        if ((year % 400 == 0) ||
            (year % 4 == 0 && year % 100 != 0)) {

            System.out.println("Leap Year");

        } else {

            System.out.println("Not a Leap Year");
        }

        sc.close();
    }
}
```

## 15.4 Code Explanation

```java
year % 400 == 0
```

Checks whether the year is divisible by 400.

```java
year % 4 == 0 && year % 100 != 0
```

Checks whether the year is divisible by 4 while excluding ordinary century years.

```java
||
```

Logical OR means at least one of the two conditions must be true.

## 15.5 Dry Run

Consider `year = 1900`.

```text
1900 % 400 == 0 → false

1900 % 4 == 0 → true

1900 % 100 != 0 → false
```

Final condition:

```text
false || (true && false)

false || false

false
```

**Output**

```text
Not a Leap Year
```

## 15.6 Complexity

- Time Complexity – **O(1)**
- Space Complexity – **O(1)**

---

# 16. Swap Two Numbers

## 16.1 Problem Statement

Exchange the values of two variables.

**Before swapping**

```text
a = 10
b = 20
```

**After swapping**

```text
a = 20
b = 10
```

## 16.2 Approach 1 – Using Temporary Variable

```java
public class Main {

    public static void main(String[] args) {

        int a = 10;
        int b = 20;

        System.out.println("Before swapping");

        System.out.println("a = " + a);
        System.out.println("b = " + b);

        // Store original value of a
        int temp = a;

        // Assign b to a
        a = b;

        // Assign original a to b
        b = temp;

        System.out.println("After swapping");

        System.out.println("a = " + a);
        System.out.println("b = " + b);
    }
}
```

### Dry Run

| Statement | a | b | temp |
|---|---|---|---|
| Initial | 10 | 20 | — |
| temp = a | 10 | 20 | 10 |
| a = b | 20 | 20 | 10 |
| b = temp | 20 | 10 | 10 |

## 16.3 Approach 2 – Without Temporary Variable

```java
int a = 10;
int b = 20;

a = a + b;

b = a - b;

a = a - b;
```

### Dry Run

| Statement | a | b |
|---|---|---|
| Initial | 10 | 20 |
| a = a + b | 30 | 20 |
| b = a - b | 30 | 10 |
| a = a - b | 20 | 10 |

The intermediate addition can overflow. Java integer wraparound still preserves this swap for ordinary `int` arithmetic, but the temporary-variable approach is clearer.

## 16.4 Approach 3 – XOR Operator

```java
int a = 10;
int b = 20;

a = a ^ b;

b = a ^ b;

a = a ^ b;
```

Important XOR properties:

```text
a ^ a = 0

a ^ 0 = a

a ^ b = b ^ a
```

### Dry Run

| Statement | a | b |
|---|---|---|
| Initial | 10 | 20 |
| a = a ^ b | 30 | 20 |
| b = a ^ b | 30 | 10 |
| a = a ^ b | 20 | 10 |

## 16.5 Complexity

All three approaches use:

- Time Complexity – **O(1)**
- Space Complexity – **O(1)**

**Recommended approach:** Use the temporary variable in normal development because it is readable and easy to maintain.

---

# 17. Decimal to Binary Conversion

## 17.1 Concept

The decimal number system uses base 10.

```text
0 1 2 3 4 5 6 7 8 9
```

The binary number system uses base 2.

```text
0 1
```

## 17.2 Decimal and Binary Table

| Decimal | Binary |
|---|---|
| 0 | 0 |
| 1 | 1 |
| 2 | 10 |
| 3 | 11 |
| 4 | 100 |
| 5 | 101 |
| 6 | 110 |
| 7 | 111 |
| 8 | 1000 |
| 9 | 1001 |
| 10 | 1010 |
| 15 | 1111 |
| 16 | 10000 |

## 17.3 Conversion Logic

Convert decimal 13 into binary.

| Number | Divide by 2 | Remainder |
|---|---|---|
| 13 | 6 | 1 |
| 6 | 3 | 0 |
| 3 | 1 | 1 |
| 1 | 0 | 1 |

Read the remainders from bottom to top.

```text
1101
```

## 17.4 Java Program

This program converts non-negative decimal integers.

```java
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Enter decimal number: ");
        int num = sc.nextInt();

        if (num < 0) {

            System.out.println("Enter a non-negative number");

            sc.close();
            return;
        }

        // Store binary digits
        StringBuilder binary = new StringBuilder();

        do {

            // Find remainder
            int remainder = num % 2;

            // Add remainder to StringBuilder
            binary.append(remainder);

            // Divide number by 2
            num /= 2;

        } while (num > 0);

        // Reverse collected remainders
        binary.reverse();

        System.out.println("Binary = " + binary);

        sc.close();
    }
}
```

## 17.5 Code Explanation

```java
StringBuilder binary = new StringBuilder();
```

Creates a mutable sequence of characters.

```java
binary.append(remainder);
```

Adds the remainder at the end.

```java
binary.reverse();
```

Reverses the collected binary digits into the correct order.

## 17.6 Dry Run

Consider `num = 13`.

| num | Remainder | Stored Digits | Updated num |
|---|---|---|---|
| 13 | 1 | 1 | 6 |
| 6 | 0 | 10 | 3 |
| 3 | 1 | 101 | 1 |
| 1 | 1 | 1011 | 0 |

After reversing,

```text
1011 → 1101
```

## 17.7 Built-in Method

```java
int num = 13;

String binary = Integer.toBinaryString(num);

System.out.println(binary);
```

**Output**

```text
1101
```

For negative integers, this built-in method returns the two's-complement binary representation.

## 17.8 Complexity

- Time Complexity – **O(log₂ n)** for positive input.
- Space Complexity – **O(log₂ n)** including the binary representation.

## 17.9 Practice Questions

- Decimal to octal.
- Decimal to hexadecimal.
- Decimal to binary using recursion.
- Count set bits in a number.
- LeetCode 191 – Number of 1 Bits.

---

# 18. Binary to Decimal Conversion

## 18.1 Concept

Every position in a binary number represents a power of 2.

Consider the binary number `1101`.

| Binary Digit | Position | Calculation | Value |
|---|---|---|---|
| 1 | 3 | 1 × 2³ | 8 |
| 1 | 2 | 1 × 2² | 4 |
| 0 | 1 | 0 × 2¹ | 0 |
| 1 | 0 | 1 × 2⁰ | 1 |

\[
8+4+0+1=13
\]

Therefore,

```text
Binary 1101 = Decimal 13
```

## 18.2 Java Program

```java
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Enter binary number: ");

        // Read binary digits as a string
        String binary = sc.next();

        long decimal = 0;

        for (int i = 0; i < binary.length(); i++) {

            // Read current character
            char ch = binary.charAt(i);

            // Validate binary digit
            if (ch != '0' && ch != '1') {

                System.out.println("Invalid binary number");

                sc.close();
                return;
            }

            // Convert character to integer
            int digit = ch - '0';

            // Check for overflow
            if (decimal > (Long.MAX_VALUE - digit) / 2) {

                System.out.println("Number is too large");

                sc.close();
                return;
            }

            // Update decimal value
            decimal = decimal * 2 + digit;
        }

        System.out.println("Decimal = " + decimal);

        sc.close();
    }
}
```

## 18.3 Important Code Explanation

```java
char ch = binary.charAt(i);
```

Returns the character at the current index.

```java
int digit = ch - '0';
```

Converts a numeric character into an integer.

```text
'1' - '0' = 1
'0' - '0' = 0
```

### Main Formula

```java
decimal = decimal * 2 + digit;
```

Whenever we append another binary digit, the previous value shifts one binary position to the left.

Multiplication by 2 performs this shift mathematically.

## 18.4 Dry Run

Consider `binary = "1101"`.

| i | Digit | Previous Decimal | Calculation | New Decimal |
|---|---|---|---|---|
| 0 | 1 | 0 | 0 × 2 + 1 | 1 |
| 1 | 1 | 1 | 1 × 2 + 1 | 3 |
| 2 | 0 | 3 | 3 × 2 + 0 | 6 |
| 3 | 1 | 6 | 6 × 2 + 1 | 13 |

**Output**

```text
Decimal = 13
```

## 18.5 Built-in Method

```java
String binary = "1101";

int decimal = Integer.parseInt(binary, 2);

System.out.println(decimal);
```

Here, `2` represents the base of the input number.

## 18.6 Complexity

For `d` binary digits:

- Time Complexity – **O(d)**
- Auxiliary Space – **O(1)** excluding the input string.

---

# 19. Find Factors of a Number

## 19.1 Concept

A factor is a number that divides another number completely without leaving a remainder.

### Example

```text
Number = 12
```

Factors:

```text
1 2 3 4 6 12
```

## 19.2 Brute Force Approach

For positive integers,

```java
int num = 12;

for (long i = 1; i <= num; i++) {

    if (num % i == 0) {

        System.out.print(i + " ");
    }
}
```

Time Complexity – O(n)

## 19.3 Optimized Approach

Factors occur in pairs.

Consider `num = 36`.

| First Factor | Second Factor |
|---|---|
| 1 | 36 |
| 2 | 18 |
| 3 | 12 |
| 4 | 9 |
| 6 | 6 |

We can find all the factors by checking only up to √n.

## 19.4 Java Program

```java
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Enter a positive number: ");
        int num = sc.nextInt();

        if (num <= 0) {

            System.out.println("Enter a positive integer");

            sc.close();
            return;
        }

        for (int i = 1; i <= num / i; i++) {

            if (num % i == 0) {

                // Print first factor
                System.out.print(i + " ");

                // Avoid duplicate square root
                if (i != num / i) {

                    // Print corresponding factor
                    System.out.print(num / i + " ");
                }
            }
        }

        sc.close();
    }
}
```

## 19.5 Code Explanation

```java
if (num % i == 0)
```

Checks whether `i` is a factor.

```java
num / i
```

Returns the corresponding factor.

For example,

```text
36 / 3 = 12
```

Therefore, both 3 and 12 are factors.

### Why Check This Condition?

```java
if (i != num / i)
```

Consider,

```text
36 / 6 = 6
```

Both factors are the same.

Without this condition, 6 would be printed twice.

## 19.6 Dry Run

Consider `num = 36`.

| i | 36 % i | Corresponding Factor | Printed |
|---|---|---|---|
| 1 | 0 | 36 | 1, 36 |
| 2 | 0 | 18 | 2, 18 |
| 3 | 0 | 12 | 3, 12 |
| 4 | 0 | 9 | 4, 9 |
| 5 | 1 | — | — |
| 6 | 0 | 6 | 6 |

**Output**

```text
1 36 2 18 3 12 4 9 6
```

The optimized approach prints factors in pairs. For ascending order, store the factors and sort them or use two separate passes.

## 19.7 Complexity

| Approach | Time | Space |
|---|---|---|
| Brute force | O(n) | O(1) |
| Factor pairs | O(√n) | O(1) |

## 19.8 Practice Questions

- Count the factors of a number.
- Find the sum of factors.
- Find all prime factors.
- Find the largest prime factor.
- Find the Kth factor.
- LeetCode 1492 – The kth Factor of n.

---

# 20. Power of a Number

## 20.1 Concept

The power of a number represents repeated multiplication of a base.

\[
a^b=\underbrace{a\times a\times\dots\times a}_{b\text{ times}}
\]

### Example

```text
Base = 2
Exponent = 5
```

\[
2^5=2\times2\times2\times2\times2=32
\]

| Base | Exponent | Result |
|---|---|---|
| 2 | 3 | 8 |
| 3 | 4 | 81 |
| 5 | 2 | 25 |
| 7 | 0 | 1 |
| 2 | -2 | 0.25 |

## 20.2 Approach 1 – Using Loop

For non-negative integer exponents,

```java
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Enter base: ");
        int base = sc.nextInt();

        System.out.print("Enter exponent: ");
        int exponent = sc.nextInt();

        if (exponent < 0) {

            System.out.println("Enter a non-negative exponent");

            sc.close();
            return;
        }

        long result = 1;

        try {

            // Multiply base repeatedly
            for (int i = 0; i < exponent; i++) {

                result = Math.multiplyExact(result, base);
            }

            System.out.println("Power = " + result);

        } catch (ArithmeticException e) {

            System.out.println("Result exceeds long range");
        }

        sc.close();
    }
}
```

`Math.multiplyExact()` detects integer overflow and throws an exception when the result cannot fit in the destination type.

## 20.3 Dry Run

Consider `base = 2`, `exponent = 5`.

| Iteration | Previous Result | Calculation | New Result |
|---|---|---|---|
| 1 | 1 | 1 × 2 | 2 |
| 2 | 2 | 2 × 2 | 4 |
| 3 | 4 | 4 × 2 | 8 |
| 4 | 8 | 8 × 2 | 16 |
| 5 | 16 | 16 × 2 | 32 |

**Output**

```text
Power = 32
```

### Complexity

- Time Complexity – **O(n)**
- Space Complexity – **O(1)**

Here `n` represents the exponent.

---

## 20.4 Approach 2 – Using Math.pow()

```java
public class Main {

    public static void main(String[] args) {

        double result = Math.pow(2, 5);

        System.out.println(result);
    }
}
```

**Output**

```text
32.0
```

`Math.pow()` returns a `double` and supports fractional and negative exponents.

---

## 20.5 Approach 3 – Binary Exponentiation

**Important for DSA and placement interviews.**

Suppose we want to calculate

\[
2^{10}
\]

Instead of multiplying 2 ten times, we can repeatedly square the base.

\[
2^{10}=(2^5)^2
\]

\[
2^5=2\times(2^2)^2
\]

This reduces the number of operations significantly.

### Mathematical Rules

When the exponent is even,

\[
a^n=(a^2)^{n/2}
\]

When the exponent is odd,

\[
a^n=a\times(a^2)^{(n-1)/2}
\]

## 20.6 Optimized Java Program

```java
public class Main {

    public static double power(double base, int exponent) {

        // Convert to long to safely handle Integer.MIN_VALUE
        long n = exponent;

        double result = 1.0;

        // Handle negative exponent
        if (n < 0) {

            if (base == 0) {
                throw new IllegalArgumentException(
                    "Zero cannot have a negative exponent"
                );
            }

            base = 1.0 / base;
            n = -n;
        }

        while (n > 0) {

            // If exponent is odd
            if (n % 2 == 1) {

                result *= base;
            }

            // Square the base
            base *= base;

            // Divide exponent by 2
            n /= 2;
        }

        return result;
    }

    public static void main(String[] args) {

        System.out.println(power(2, 10));

        System.out.println(power(2, -2));
    }
}
```

## 20.7 Code Explanation

### Part 1 – Check Odd Exponent

```java
if (n % 2 == 1) {
    result *= base;
}
```

When the exponent is odd, one copy of the current base must be included in the result.

### Part 2 – Square the Base

```java
base *= base;
```

```text
2 → 4 → 16 → 256
```

### Part 3 – Divide Exponent

```java
n /= 2;
```

```text
10 → 5 → 2 → 1 → 0
```

The exponent is reduced by approximately half in every iteration.

## 20.8 Dry Run

Consider `base = 2`, `exponent = 10`.

| Iteration | Base | Exponent | Odd? | Updated Result | Next Base | Next Exponent |
|---|---|---|---|---|---|---|
| 1 | 2 | 10 | No | 1 | 4 | 5 |
| 2 | 4 | 5 | Yes | 4 | 16 | 2 |
| 3 | 16 | 2 | No | 4 | 256 | 1 |
| 4 | 256 | 1 | Yes | 1024 | 65536 | 0 |

**Output**

```text
1024.0
```

The implementation uses floating-point arithmetic, so very large or very small results can encounter precision or range limitations. It returns 1 for an exponent of zero, including `0^0`, following the programming convention used here.

## 20.9 Complexity Comparison

| Approach | Time Complexity | Space Complexity |
|---|---|---|
| Repeated multiplication | O(n) | O(1) |
| Recursive multiplication | O(n) | O(n) |
| Binary exponentiation | O(log n) | O(1) |

## 20.10 Practice Questions

- Calculate power without `Math.pow()`.
- Calculate power using recursion.
- Handle negative exponents.
- Implement modular exponentiation.
- LeetCode 50 – Pow(x, n).
- LeetCode 231 – Power of Two.
- LeetCode 326 – Power of Three.
- LeetCode 342 – Power of Four.

---

# Module 3 – Important Programming Patterns

Instead of memorising all 20 programs individually, understand these reusable programming patterns.

## Pattern 1 – Divisibility

```java
if (num % i == 0) {

}
```

Used in:

- Even or odd
- Prime number
- Factors
- Perfect number
- GCD
- Leap year

## Pattern 2 – Digit Extraction

```java
while (num > 0) {

    int digit = num % 10;

    num /= 10;
}
```

Used in:

- Armstrong number
- Palindrome number
- Strong number
- Sum of digits
- Count digits
- Reverse number

## Pattern 3 – Accumulation

```java
int sum = 0;

for (int i = 1; i <= n; i++) {

    sum += i;
}
```

Used in:

- Sum of natural numbers
- Sum of digits
- Perfect number
- Armstrong number
- Strong number

## Pattern 4 – Multiplication

```java
long result = 1;

for (int i = 1; i <= n; i++) {

    result *= i;
}
```

Used in:

- Factorial
- Product of digits
- Power calculations

## Pattern 5 – Reverse Construction

```java
reverse = reverse * 10 + digit;
```

Used in:

- Reverse number
- Palindrome number
- Digit manipulation

## Pattern 6 – Boolean Flag

```java
boolean flag = true;

if (condition) {

    flag = false;
}
```

Used in:

- Prime number
- Searching
- Validation
- Sorted array checking
- Condition-based problems

## Pattern 7 – Square Root Optimization

```java
for (int i = 1; i <= num / i; i++) {

}
```

Used in:

- Prime checking
- Finding factors
- Perfect number
- Prime factorization

## Pattern 8 – Repeated Division

```java
while (num > 0) {

    int remainder = num % base;

    num /= base;
}
```

Used in:

- Decimal to binary
- Decimal to octal
- Decimal to hexadecimal
- Digit extraction

---

# Module 3 – Complete Complexity Revision Table

Let `d` represent digit count, `k` represent the number of values in a range, and `R` represent the upper range limit.

| No. | Programming Question | Time Complexity | Auxiliary Space |
|---|---|---|---|
| 1 | Even or odd | O(1) | O(1) |
| 2 | Prime number | O(√n) | O(1) |
| 3 | Prime numbers within range | O(k√R) | O(1) |
| 4 | Factorial iterative | O(n) | O(1) |
| 5 | Fibonacci iterative | O(n) | O(1) |
| 6 | Armstrong number | O(d²) | O(d) |
| 7 | Palindrome number | O(d) | O(1) |
| 8 | Reverse number | O(d) | O(1) |
| 9 | Sum of digits | O(d) | O(1) |
| 10 | Count digits | O(d) | O(1) |
| 11 | Perfect number optimized | O(√n) | O(1) |
| 12 | Strong number | O(d) | O(1) |
| 13 | GCD | O(log min(a,b)) | O(1) |
| 14 | LCM | O(log min(a,b)) | O(1) |
| 15 | Leap year | O(1) | O(1) |
| 16 | Swap numbers | O(1) | O(1) |
| 17 | Decimal to binary | O(log n) | O(log n) |
| 18 | Binary to decimal | O(d) | O(1) |
| 19 | Find factors | O(√n) | O(1) |
| 20 | Binary exponentiation | O(log n) | O(1) |

These complexities assume constant-time primitive arithmetic and exclude printed output storage.

---

# Module 3 – Frequently Asked Interview Questions

## Q1. What is the difference between `/` and `%`?

`/` returns the quotient, while `%` returns the remainder.

```java
17 / 5 = 3

17 % 5 = 2
```

## Q2. Why do we use `num % 10`?

To extract the last decimal digit of a number.

## Q3. Why do we use `num / 10`?

To remove the last decimal digit using integer division.

## Q4. Why do we initialize sum with 0 and factorial with 1?

Zero is the additive identity.

One is the multiplicative identity.

```text
5 + 0 = 5

5 × 1 = 5
```

## Q5. Why store the original number?

Because operations such as repeated division modify the working variable. The original number is required for comparison.

## Q6. Why is 1 not a prime number?

A prime number must have exactly two distinct positive factors. The number 1 has only one.

## Q7. Why is 0 factorial equal to 1?

The factorial recurrence gives

\[
1!=1\times0!
\]

Since `1! = 1`, we get `0! = 1`.

## Q8. What is the difference between `while` and `do-while`?

A while loop checks its condition before execution.

A do-while loop executes once before checking its condition.

## Q9. Why does reversing a number require multiplication by 10?

Multiplication by 10 shifts existing decimal digits one position to the left, allowing a new digit to be appended.

## Q10. What is the difference between iteration and recursion?

| Iteration | Recursion |
|---|---|
| Uses loops | Uses method calls |
| Usually requires less memory | Requires call stack memory |
| Stops when loop condition fails | Stops when base condition is reached |
| Can run indefinitely | Can cause StackOverflowError |

## Q11. Why is the Euclidean algorithm efficient?

It repeatedly reduces the problem using remainders and requires logarithmically many iterations in the worst case.

## Q12. What is integer overflow?

Integer overflow occurs when a mathematical result exceeds the range of an integer data type.

```java
int x = Integer.MAX_VALUE;

System.out.println(x + 1);
```

**Output**

```text
-2147483648
```

## Q13. Does `^` calculate power in Java?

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

## Q14. What is the difference between `break` and `return`?

- `break` exits the nearest enclosing loop or switch.
- `return` exits the current method.

## Q15. What is the difference between a factor and a multiple?

A factor divides a number completely.

A multiple is obtained by multiplying a number by an integer.

```text
Factors of 6 = 1, 2, 3, 6

Positive multiples of 6 = 6, 12, 18, 24...
```

---

# Module 3 – Additional Placement Practice Questions

After completing the 20 main programs, solve these additional problems independently.

## Level 1 – Beginner

- [ ] 21. Check positive, negative or zero.
- [ ] 22. Find the largest of two numbers.
- [ ] 23. Find the largest of three numbers.
- [ ] 24. Find the smallest of three numbers.
- [ ] 25. Find the sum of first N natural numbers.
- [ ] 26. Print a multiplication table.
- [ ] 27. Find the sum of squares of natural numbers.
- [ ] 28. Find the sum of cubes of natural numbers.
- [ ] 29. Calculate the product of digits.
- [ ] 30. Find the first and last digits.
- [ ] 31. Find the sum of first and last digits.
- [ ] 32. Count even and odd digits.
- [ ] 33. Find the largest digit.
- [ ] 34. Find the smallest digit.
- [ ] 35. Calculate the frequency of a digit.

## Level 2 – Intermediate

- [ ] 36. Check Neon number.
- [ ] 37. Check Automorphic number.
- [ ] 38. Check Harshad number.
- [ ] 39. Check Spy number.
- [ ] 40. Check Duck number.
- [ ] 41. Check Sunny number.
- [ ] 42. Check Happy number.
- [ ] 43. Check Disarium number.
- [ ] 44. Check Kaprekar number.
- [ ] 45. Check Abundant number.
- [ ] 46. Check Deficient number.
- [ ] 47. Find prime factors.
- [ ] 48. Find the Nth prime number.
- [ ] 49. Check perfect square.
- [ ] 50. Check perfect cube.
- [ ] 51. Find trailing zeros in factorial.
- [ ] 52. Find repeated digit sum.
- [ ] 53. Check whether two numbers are coprime.
- [ ] 54. Convert decimal to octal.
- [ ] 55. Convert decimal to hexadecimal.

## Level 3 – DSA and Placement-Oriented

- [ ] 56. Implement Sieve of Eratosthenes.
- [ ] 57. Implement binary exponentiation.
- [ ] 58. Implement modular exponentiation.
- [ ] 59. Find GCD of an array.
- [ ] 60. Find LCM of an array.
- [ ] 61. Count set bits.
- [ ] 62. Check power of two using bit manipulation.
- [ ] 63. Find square root using binary search.
- [ ] 64. Reverse an integer with overflow handling.
- [ ] 65. Find the Nth Fibonacci number using memoization.
- [ ] 66. Find factorial using BigInteger.
- [ ] 67. Find the Kth factor.
- [ ] 68. Generate Pascal's triangle.
- [ ] 69. Find the digital root of a number.
- [ ] 70. Implement base conversion for bases 2 to 36.

---

# Module 3 – Recommended LeetCode Questions

| No. | Problem Number | Problem Name | Difficulty |
|---|---|---|---|
| 1 | 9 | Palindrome Number | Easy |
| 2 | 7 | Reverse Integer | Medium |
| 3 | 509 | Fibonacci Number | Easy |
| 4 | 70 | Climbing Stairs | Easy |
| 5 | 204 | Count Primes | Medium |
| 6 | 507 | Perfect Number | Easy |
| 7 | 258 | Add Digits | Easy |
| 8 | 202 | Happy Number | Easy |
| 9 | 50 | Pow(x, n) | Medium |
| 10 | 231 | Power of Two | Easy |
| 11 | 326 | Power of Three | Easy |
| 12 | 342 | Power of Four | Easy |
| 13 | 367 | Valid Perfect Square | Easy |
| 14 | 69 | Sqrt(x) | Easy |
| 15 | 191 | Number of 1 Bits | Easy |
| 16 | 172 | Factorial Trailing Zeroes | Medium |
| 17 | 1492 | The kth Factor of n | Medium |
| 18 | 1979 | Find Greatest Common Divisor of Array | Easy |
| 19 | 1281 | Subtract the Product and Sum of Digits of an Integer | Easy |
| 20 | 1342 | Number of Steps to Reduce a Number to Zero | Easy |

---

# Module 3 – Completion Checklist

Before moving to Module 4, make sure you can complete the following without looking at the solutions.

- [ ] Understand all 20 fundamental programs.
- [ ] Write each program independently.
- [ ] Explain every important line of code.
- [ ] Perform a dry run manually.
- [ ] Understand digit extraction and removal.
- [ ] Understand mathematical operators.
- [ ] Understand boolean flags.
- [ ] Understand integer overflow.
- [ ] Handle zero and negative inputs.
- [ ] Understand brute force and optimized approaches.
- [ ] Calculate time and space complexity.
- [ ] Explain the Euclidean algorithm.
- [ ] Explain square root optimization.
- [ ] Explain binary exponentiation.
- [ ] Solve additional placement practice questions.
- [ ] Solve related LeetCode problems.

**Next Module – Module 4: Pattern Programming**

- Square pattern
- Hollow square pattern
- Right-angled triangle
- Inverted triangle
- Pyramid pattern
- Inverted pyramid
- Diamond pattern
- Hollow diamond
- Butterfly pattern
- Pascal's triangle
- Floyd's triangle
- Number patterns
- Alphabet patterns
- Zigzag patterns
