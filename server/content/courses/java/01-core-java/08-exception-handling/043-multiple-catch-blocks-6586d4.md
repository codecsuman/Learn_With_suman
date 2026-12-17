---
{
  "schemaVersion": 1,
  "id": "java-core-java-exception-handling-multiple-catch-blocks-6586d42997",
  "slug": "multiple-catch-blocks",
  "title": "Multiple Catch Blocks",
  "order": 43,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 340,
  "sourceEndLine": 484,
  "sourceHeading": "Multiple Catch Blocks"
}
---
### 5. Multiple Catch Blocks

A single try block can have multiple catch blocks to handle different types of exceptions.

### 5.1 Syntax


```java
try {

    // Risky code

} catch (ArithmeticException e) {

    // Handle arithmetic exception

} catch (NullPointerException e) {

    // Handle null pointer exception

} catch (Exception e) {

    // Handle other exceptions
}
```


### 5.2 Example


```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        try {

            int[] arr = {10, 20, 30};

            System.out.print("Enter index: ");
            int index = sc.nextInt();

            System.out.print("Enter divisor: ");
            int divisor = sc.nextInt();

            int result = arr[index] / divisor;

            System.out.println(result);

        } catch (ArrayIndexOutOfBoundsException e) {

            System.out.println("Invalid array index");

        } catch (ArithmeticException e) {

            System.out.println("Cannot divide by zero");

        } catch (Exception e) {

            System.out.println("Something went wrong");
        }
    }
}
```

Test cases

| Index | Divisor | Output |
| --- | --- | --- |
| 1 | 2 | 10 |
| 5 | 2 | Invalid array index |
| 1 | 0 | Cannot divide by zero |
| -1 | 0 | Invalid array index |
| abc | — | Something went wrong |

If both the array index and divisor are invalid, Java evaluates the array access first, so the index exception occurs before the division.

### 5.3 Catch block ordering

Always place more specific exception classes before their parent classes.
Incorrect

```java
try {

    int result = 10 / 0;

} catch (Exception e) {

    System.out.println("Exception");

} catch (ArithmeticException e) {

    System.out.println("Arithmetic Exception");
}
```

This produces a compilation error because Exception already handles ArithmeticException.

The second catch block is unreachable.
Correct

```java
try {

    int result = 10 / 0;

} catch (ArithmeticException e) {

    System.out.println("Arithmetic Exception");

} catch (Exception e) {

    System.out.println("General Exception");
}
```


### 5.4 Multi-catch block

Java allows multiple exception types to share a single catch block using the | operator.

```java
try {

    int[] arr = {10, 20, 30};

    int number = Integer.parseInt("abc");

    System.out.println(arr[number]);

} catch (NumberFormatException | ArrayIndexOutOfBoundsException e) {

    System.out.println("Invalid input or array index");
}
```

Invalid multi-catch

```java
catch (Exception | ArithmeticException e) {

}
```

This is not allowed because ArithmeticException is a subclass of Exception.

### 5.5 Nested try-catch

A try-catch block can contain another try-catch block.

```java
public class Main {
    public static void main(String[] args) {

        try {

            System.out.println("Outer try");

            try {

                int result = 10 / 0;

            } catch (ArithmeticException e) {

                System.out.println("Inner catch");
            }

            int[] arr = {10, 20};

            System.out.println(arr[5]);

        } catch (ArrayIndexOutOfBoundsException e) {

            System.out.println("Outer catch");
        }
    }
}
```


### Output:

Outer try
Inner catch
Outer catch
