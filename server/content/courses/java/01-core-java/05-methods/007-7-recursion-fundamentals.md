---
{
  "schemaVersion": 1,
  "id": "java-core-java-methods-7-recursion-fundamentals",
  "slug": "7-recursion-fundamentals",
  "title": "5.7 Recursion Fundamentals",
  "order": 7,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Methods"
  ],
  "role": "lesson",
  "topicGroup": "Methods",
  "difficulty": "intermediate"
}
---
## 5.7 Recursion Fundamentals

Recursion is one of the most important concepts for DSA, especially for the following topics.

- Trees
- Graphs
- Backtracking
- Dynamic programming
- Merge sort
- Quick sort
- Binary search
- Subsets
- Permutations
- Divide and conquer

### 1. What is recursion?

Recursion is a programming technique in which a method calls itself directly or indirectly to solve a smaller version of a problem.

#### Basic example

```java
static void display() {

    System.out.println("Hello");

    display();
}
```

The method continuously calls itself.

Without a stopping condition, it will eventually cause a `StackOverflowError`.

---

### 2. Components of recursion

Every terminating recursive solution needs three essential components.

| Component | Purpose |
|---|---|
| Base case | Stops recursion |
| Recursive call | Calls the method again |
| Progress toward the base case | Makes the problem smaller or closer to termination |

#### General syntax

```java
static void function(int n) {

    // Base case
    if (n <= 0) {
        return;
    }

    // Processing
    System.out.println(n);

    // Recursive call
    function(n - 1);
}
```

---

### 3. Print numbers from N to 1

#### Problem

Given `n = 5`, print numbers from 5 to 1 using recursion.

#### Expected output

```text
5 4 3 2 1
```

#### Complete code

```java
public class Main {

    static void printNumbers(int n) {

        // Base case
        if (n <= 0) {
            return;
        }

        // Print current number
        System.out.print(n + " ");

        // Recursive call with smaller input
        printNumbers(n - 1);
    }

    public static void main(String[] args) {

        printNumbers(5);
    }
}
```

#### Code explanation

##### Part 1 — Method declaration

```java
static void printNumbers(int n)
```

- `static` allows calling without an object.
- `void` means no value is returned.
- `n` represents the current number.

##### Part 2 — Base case

```java
if (n <= 0) {
    return;
}
```

When `n` reaches zero, the method stops calling itself.

##### Part 3 — Processing

```java
System.out.print(n + " ");
```

Prints the current number before making the recursive call.

##### Part 4 — Recursive call

```java
printNumbers(n - 1);
```

Reduces the current number by one and calls the same method again.

#### Dry run

| Call | n | Base case | Output | Next call |
|---|---:|---|---:|---|
| 1 | 5 | False | 5 | `printNumbers(4)` |
| 2 | 4 | False | 4 | `printNumbers(3)` |
| 3 | 3 | False | 3 | `printNumbers(2)` |
| 4 | 2 | False | 2 | `printNumbers(1)` |
| 5 | 1 | False | 1 | `printNumbers(0)` |
| 6 | 0 | True | — | Return |

#### Recursion flow

```mermaid
flowchart TD
    A["printNumbers(5) — Print 5"] --> B["printNumbers(4) — Print 4"]
    B --> C["printNumbers(3) — Print 3"]
    C --> D["printNumbers(2) — Print 2"]
    D --> E["printNumbers(1) — Print 1"]
    E --> F["printNumbers(0) — Base case"]
    F --> G["Return through previous calls"]
```

**Time complexity:** O(n)  
**Auxiliary space complexity:** O(n)

---

### 4. Print numbers from 1 to N

Now we change the position of the recursive call.

```java
public class Main {

    static void printNumbers(int n) {

        if (n <= 0) {
            return;
        }

        // First make the recursive call
        printNumbers(n - 1);

        // Print while returning
        System.out.print(n + " ");
    }

    public static void main(String[] args) {

        printNumbers(5);
    }
}
```

**Output**

```text
1 2 3 4 5
```

#### Why does the output change?

The printing statement executes after the recursive call finishes.

#### Calling phase

| Call | Action |
|---|---|
| `printNumbers(5)` | Wait for 4 |
| `printNumbers(4)` | Wait for 3 |
| `printNumbers(3)` | Wait for 2 |
| `printNumbers(2)` | Wait for 1 |
| `printNumbers(1)` | Wait for 0 |
| `printNumbers(0)` | Return |

#### Returning phase

| Returning method | Output |
|---|---:|
| `printNumbers(1)` | 1 |
| `printNumbers(2)` | 2 |
| `printNumbers(3)` | 3 |
| `printNumbers(4)` | 4 |
| `printNumbers(5)` | 5 |

#### Most important recursion concept

| Processing position | Execution |
|---|---|
| Before recursive call | During the calling phase |
| After recursive call | During the returning phase |

---

### 5. Factorial using recursion

#### Problem

Find the factorial of a non-negative number.

#### Mathematical concept

\[
5! = 5 \times 4 \times 3 \times 2 \times 1
\]

\[
5! = 120
\]

Recursive formula:

\[
n! = n \times (n-1)!
\]

Base case:

\[
0! = 1
\]

#### Complete code

```java
public class Main {

    static long factorial(int n) {

        // Validate input
        if (n < 0 || n > 20) {
            throw new IllegalArgumentException(
                "Enter a number between 0 and 20"
            );
        }

        // Base case
        if (n == 0 || n == 1) {
            return 1;
        }

        // Recursive calculation
        return n * factorial(n - 1);
    }

    public static void main(String[] args) {

        long result = factorial(5);

        System.out.println(result);
    }
}
```

**Output**

```text
120
```

The upper limit is 20 because `21!` exceeds the range of Java's `long` data type.

#### Understanding the most important line

```java
return n * factorial(n - 1);
```

When `n = 5`, the method must calculate:

```java
return 5 * factorial(4);
```

It cannot complete the multiplication until `factorial(4)` returns its answer.

#### Complete dry run

##### Calling phase

```text
factorial(5) = 5 × factorial(4)

factorial(4) = 4 × factorial(3)

factorial(3) = 3 × factorial(2)

factorial(2) = 2 × factorial(1)

factorial(1) = 1
```

##### Returning phase

```text
factorial(1) = 1

factorial(2) = 2 × 1  = 2

factorial(3) = 3 × 2  = 6

factorial(4) = 4 × 6  = 24

factorial(5) = 5 × 24 = 120
```

#### Recursion visualization

```mermaid
flowchart TD
    A["factorial(5)"] -->|"5 ×"| B["factorial(4)"]
    B -->|"4 ×"| C["factorial(3)"]
    C -->|"3 ×"| D["factorial(2)"]
    D -->|"2 ×"| E["factorial(1)"]
    E -->|"Return 1"| F["2 × 1 = 2"]
    F --> G["3 × 2 = 6"]
    G --> H["4 × 6 = 24"]
    H --> I["5 × 24 = 120"]
```

**Time complexity:** O(n)  
**Auxiliary space complexity:** O(n)

---

### 6. Sum of first N natural numbers

#### Problem

For `n = 5`, calculate:

```text
5 + 4 + 3 + 2 + 1 = 15
```

#### Recursive formula

\[
sum(n) = n + sum(n-1)
\]

#### Code

```java
public class Main {

    static int sum(int n) {

        // Base case
        if (n <= 0) {
            return 0;
        }

        // Recursive call
        return n + sum(n - 1);
    }

    public static void main(String[] args) {

        System.out.println(sum(5));
    }
}
```

**Output**

```text
15
```

#### Dry run

| Method | Calculation | Return value |
|---|---|---:|
| `sum(0)` | Base case | 0 |
| `sum(1)` | 1 + 0 | 1 |
| `sum(2)` | 2 + 1 | 3 |
| `sum(3)` | 3 + 3 | 6 |
| `sum(4)` | 4 + 6 | 10 |
| `sum(5)` | 5 + 10 | 15 |

**Time complexity:** O(n)  
**Auxiliary space complexity:** O(n)

For production calculations, the mathematical formula `n * (n + 1) / 2` can solve this in O(1) time with appropriate overflow handling.

---

### 7. Fibonacci number using recursion

#### Problem

Find the Nth Fibonacci number, using zero-based indexing.

```text
0 1 1 2 3 5 8 13 21 34
```

#### Formula

\[
F(n) = F(n-1) + F(n-2)
\]

Base cases:

\[
F(0) = 0
\]

\[
F(1) = 1
\]

#### Code

```java
public class Main {

    static int fibonacci(int n) {

        if (n < 0) {
            throw new IllegalArgumentException(
                "Negative index"
            );
        }

        // Base cases
        if (n == 0 || n == 1) {
            return n;
        }

        // Two recursive calls
        return fibonacci(n - 1)
             + fibonacci(n - 2);
    }

    public static void main(String[] args) {

        System.out.println(fibonacci(5));
    }
}
```

**Output**

```text
5
```

#### Recursion tree for fibonacci(5)

```mermaid
flowchart TD
    A["F(5)"] --> B["F(4)"]
    A --> C["F(3)"]
    B --> D["F(3)"]
    B --> E["F(2)"]
    C --> F["F(2)"]
    C --> G["F(1) = 1"]
    D --> H["F(2)"]
    D --> I["F(1) = 1"]
    E --> J["F(1) = 1"]
    E --> K["F(0) = 0"]
    F --> L["F(1) = 1"]
    F --> M["F(0) = 0"]
    H --> N["F(1) = 1"]
    H --> O["F(0) = 0"]
```

#### Dry run

```text
F(0) = 0

F(1) = 1

F(2) = 1 + 0 = 1

F(3) = 1 + 1 = 2

F(4) = 2 + 1 = 3

F(5) = 3 + 2 = 5
```

#### Complexity

- Time complexity — O(2ⁿ) upper bound, more precisely Θ(φⁿ).
- Auxiliary space complexity — O(n).

#### Why is recursive Fibonacci slow?

The same problems are calculated repeatedly.

For example, `F(3)` and `F(2)` appear multiple times in the recursion tree.

This problem can be optimized using:

- Memoization
- Dynamic programming
- Iteration

Also, Fibonacci numbers above `F(46)` exceed Java's `int` range.

---

### 8. Sum of digits using recursion

#### Problem

```text
Input = 1234

Output = 10
```

#### Logic

```java
n % 10
```

Extracts the last digit.

```java
n / 10
```

Removes the last digit for a non-negative integer.

#### Code

```java
public class Main {

    static int sumDigits(int n) {

        if (n == 0) {
            return 0;
        }

        return Math.abs(n % 10) + sumDigits(n / 10);
    }

    public static void main(String[] args) {

        System.out.println(sumDigits(1234));
    }
}
```

**Output**

```text
10
```

#### Dry run

```text
sumDigits(1234)
= 4 + sumDigits(123)

= 4 + 3 + sumDigits(12)

= 4 + 3 + 2 + sumDigits(1)

= 4 + 3 + 2 + 1 + sumDigits(0)

= 4 + 3 + 2 + 1 + 0

= 10
```

**Time complexity:** O(d), where d is the number of digits.  
**Auxiliary space complexity:** O(d).

---

### 9. Reverse an array using recursion

#### Problem

```text
Input  = [10, 20, 30, 40, 50]

Output = [50, 40, 30, 20, 10]
```

#### Approach

Use two pointers.

- `left` starts at the first index.
- `right` starts at the last index.
- Swap both elements.
- Move both pointers toward the middle.
- Stop when `left >= right`.

#### Complete code

```java
import java.util.Arrays;

public class Main {

    static void reverse(int[] arr, int left, int right) {

        // Base case
        if (left >= right) {
            return;
        }

        // Swap elements
        int temp = arr[left];

        arr[left] = arr[right];

        arr[right] = temp;

        // Move both pointers inward
        reverse(arr, left + 1, right - 1);
    }

    public static void main(String[] args) {

        int[] arr = {10, 20, 30, 40, 50};

        reverse(arr, 0, arr.length - 1);

        System.out.println(Arrays.toString(arr));
    }
}
```

**Output**

```text
[50, 40, 30, 20, 10]
```

#### Dry run

| Call | Left | Right | Array after operation |
|---|---:|---:|---|
| 1 | 0 | 4 | `[50, 20, 30, 40, 10]` |
| 2 | 1 | 3 | `[50, 40, 30, 20, 10]` |
| 3 | 2 | 2 | Base case reached |

**Time complexity:** O(n)  
**Auxiliary space complexity:** O(n)

---

### 10. Types of recursion

#### A. Direct recursion

A method directly calls itself.

```java
static void fun(int n) {

    if (n <= 0) {
        return;
    }

    fun(n - 1);
}
```

#### B. Indirect recursion

Two or more methods call each other recursively.

```java
static void first(int n) {

    if (n <= 0) {
        return;
    }

    System.out.println(n);

    second(n - 1);
}

static void second(int n) {

    if (n <= 0) {
        return;
    }

    System.out.println(n);

    first(n - 1);
}
```

#### C. Tail recursion

The recursive call is the final operation of the method.

```java
static void print(int n) {

    if (n <= 0) {
        return;
    }

    System.out.println(n);

    print(n - 1);
}
```

Java does not guarantee tail-call optimization. Tail-recursive methods can still cause a stack overflow.

#### D. Head recursion

The recursive call happens before the main processing operation.

```java
static void print(int n) {

    if (n <= 0) {
        return;
    }

    print(n - 1);

    System.out.println(n);
}
```

#### E. Tree recursion

A method makes multiple recursive calls.

```java
static int fibonacci(int n) {

    if (n <= 1) {
        return n;
    }

    return fibonacci(n - 1)
         + fibonacci(n - 2);
}
```

This example assumes a non-negative input.

---

### 11. Recursion vs iteration

| Recursion | Iteration |
|---|---|
| Uses method calls | Uses loops |
| Requires a termination condition | Requires a termination condition |
| Uses call stack space | Often uses constant auxiliary space |
| Has method-calling overhead | Usually has less overhead |
| Can cause stack overflow | Can cause infinite loops |
| Useful for trees and backtracking | Useful for straightforward repetition |
| Often expresses recursive problems clearly | Often more memory-efficient |

---

### 12. What is StackOverflowError?

A `StackOverflowError` occurs when a thread requires more stack space than is available.

#### Example

```java
public class Main {

    static void test() {

        test();
    }

    public static void main(String[] args) {

        test();
    }
}
```

**Error**

```text
Exception in thread "main"
java.lang.StackOverflowError
```

#### Common reasons

- Missing base case.
- Incorrect base condition.
- Recursive inputs moving away from the base case.
- Excessively deep recursion.
- Infinite mutual recursion.
