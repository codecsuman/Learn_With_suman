---
{
  "schemaVersion": 1,
  "id": "java-core-java-java-fundamentals-scanner-and-user-input",
  "slug": "scanner-and-user-input",
  "title": "Scanner and user input",
  "order": 8,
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
## 8. Scanner and User Input

### 8.1 What is Scanner?

Scanner is a predefined class available in the `java.util` package.

It is used to read input from sources such as keyboards, files and strings.

### 8.2 Import Scanner

```java
import java.util.Scanner;
```

### 8.3 Create Scanner Object

```java
Scanner sc = new Scanner(System.in);
```

| Component | Explanation |
|---|---|
| Scanner | Class name |
| sc | Reference variable |
| new | Creates an object |
| Scanner() | Constructor |
| System.in | Standard input stream |

### 8.4 Scanner Methods

| Method | Purpose |
|---|---|
| `nextInt()` | Read an integer |
| `nextLong()` | Read a long |
| `nextDouble()` | Read a double |
| `nextFloat()` | Read a float |
| `nextBoolean()` | Read a boolean |
| `next()` | Read the next token |
| `nextLine()` | Read the remaining line |
| `nextByte()` | Read a byte |
| `nextShort()` | Read a short |
| `hasNextInt()` | Check whether the next token is an integer |
| `close()` | Close the scanner and its underlying closeable source |

### 8.5 Taking Integer Input

```java
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Enter a number: ");

        int number = sc.nextInt();

        System.out.println("Number = " + number);

        sc.close();
    }
}
```

Input

```text
25
```

Output

```text
Enter a number: 25
Number = 25
```

### 8.6 Addition of Two Numbers

```java
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {

        // Create Scanner object
        Scanner sc = new Scanner(System.in);

        // Read first number
        int a = sc.nextInt();

        // Read second number
        int b = sc.nextInt();

        // Calculate sum
        int sum = a + b;

        // Print result
        System.out.println(sum);

        sc.close();
    }
}
```

Input

```text
10 20
```

Output

```text
30
```

### 8.7 Taking String Input

#### Using next()

```java
String name = sc.next();
```

Input

```text
Suman Roy
```

Stored value

```text
Suman
```

#### Using nextLine()

```java
String name = sc.nextLine();
```

Input

```text
Suman Roy
```

Stored value

```text
Suman Roy
```

### 8.8 Difference Between next() and nextLine()

| Feature | next() | nextLine() |
|---|---|---|
| Reads | Next token | Remaining line |
| Reads spaces within input | No, with default delimiter | Yes |
| Stops at | Delimiter | Line separator |
| Suitable for | Single words | Full names and sentences |

### 8.9 Common Scanner Problem

```java
int age = sc.nextInt();

String name = sc.nextLine();
```

Input

```text
22
Suman Roy
```

The `nextInt()` method reads `22` and leaves the line separator behind.

The following `nextLine()` consumes the remaining empty part of that line.

#### Correct Solution

```java
int age = sc.nextInt();

sc.nextLine(); // Consume remaining line

String name = sc.nextLine();
```

#### Complete Program

```java
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Enter age: ");

        int age = sc.nextInt();

        sc.nextLine();

        System.out.print("Enter full name: ");

        String name = sc.nextLine();

        System.out.println("Name = " + name);

        System.out.println("Age = " + age);

        sc.close();
    }
}
```

### 8.10 Taking Character Input

Scanner does not provide a `nextChar()` method.

```java
char ch = sc.next().charAt(0);

System.out.println(ch);
```

Input

```text
Java
```

Output

```text
J
```

### 8.11 Taking Array Input

```java
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        // Read array size
        int n = sc.nextInt();

        // Create array
        int[] arr = new int[n];

        // Read elements
        for (int i = 0; i < n; i++) {

            arr[i] = sc.nextInt();
        }

        // Print elements
        for (int i = 0; i < n; i++) {

            System.out.print(arr[i] + " ");
        }

        sc.close();
    }
}
```

Input

```text
5
10 20 30 40 50
```

Output

```text
10 20 30 40 50
```

#### Dry Run

| Iteration | i | Input | Updated element |
|---|---:|---:|---|
| 1 | 0 | 10 | arr[0] = 10 |
| 2 | 1 | 20 | arr[1] = 20 |
| 3 | 2 | 30 | arr[2] = 30 |
| 4 | 3 | 40 | arr[3] = 40 |
| 5 | 4 | 50 | arr[4] = 50 |

### 8.12 Input Validation

```java
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        if (sc.hasNextInt()) {

            int number = sc.nextInt();

            System.out.println(number);

        } else {

            System.out.println("Invalid input");
        }

        sc.close();
    }
}
```

### 8.13 Scanner vs BufferedReader

| Feature | Scanner | BufferedReader |
|---|---|---|
| Package | java.util | java.io |
| Speed | Generally slower | Generally faster |
| Integer parsing | Built-in | Manual parsing |
| Beginner-friendly | Yes | Moderate |
| Large competitive programming input | Less suitable | Often preferred |

#### BufferedReader Example

```java
import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.io.IOException;

public class Main {

    public static void main(String[] args)
            throws IOException {

        BufferedReader br = new BufferedReader(
            new InputStreamReader(System.in)
        );

        int number = Integer.parseInt(
            br.readLine().trim()
        );

        System.out.println(number);
    }
}
```

**Placement tip:** Learn Scanner first. Learn BufferedReader for coding assessments involving large inputs.
