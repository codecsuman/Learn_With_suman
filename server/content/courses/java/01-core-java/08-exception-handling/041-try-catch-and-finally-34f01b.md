---
{
  "schemaVersion": 1,
  "id": "java-core-java-exception-handling-try-catch-and-finally-34f01b3238",
  "slug": "try-catch-and-finally",
  "title": "Try, Catch and Finally",
  "order": 41,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 27,
  "sourceEndLine": 197,
  "sourceHeading": "Try, Catch and Finally"
}
---
### 3. Try, Catch and Finally


### 3.1 Try block

The try block contains statements that may generate an exception.

```java
try {
    int result = 10 / 0;
}
```

A normal try block must be followed by at least one catch or finally block.

Try-with-resources is a separate form that can be used without either.

### 3.2 Catch block

The catch block handles an exception thrown from the associated try block.

### Syntax


```java
try {
    // Risky code
} catch (ExceptionType e) {
    // Exception handling code
}
```

Complete example

```java
public class Main {
    public static void main(String[] args) {

        try {

            int a = 10;
            int b = 0;

            int result = a / b;

            System.out.println(result);

        } catch (ArithmeticException e) {

            System.out.println("Division by zero is not allowed");

        }

        System.out.println("Program continues");
    }
}
```

Internal execution
This diagram assumes the exception has a matching catch block. Otherwise, the exception propagates.
Exception object methods
When an exception is caught, Java provides an exception object that contains information about the problem.

```java
try {
    int result = 10 / 0;

} catch (ArithmeticException e) {

    System.out.println(e.getMessage());

    System.out.println(e.toString());

    e.printStackTrace();
}
```


| Method | Description |
| --- | --- |
| getMessage() | Returns the exception&#x27;s detail message |
| toString() | Returns the exception class and its message |
| printStackTrace() | Prints the exception information and call stack |
| getCause() | Returns the underlying cause, if available |
| getClass() | Returns the exception object&#x27;s runtime class |
| getSuppressed() | Returns suppressed exceptions |


### For the division-by-zero example:

/ by zero
java.lang.ArithmeticException: / by zero

### 3.3 Finally block

The finally block normally executes whether an exception occurs or not.


### It is primarily used for cleanup operations, such as:

- Closing database connections.
- Closing files.
- Releasing resources.
- Releasing locks.

### Syntax


```java
try {
    // Risky code
} catch (Exception e) {
    // Handle exception
} finally {
    // Cleanup code
}
```


### Example


```java
public class Main {
    public static void main(String[] args) {

        try {
            System.out.println("Inside try");

            int result = 10 / 0;

            System.out.println(result);

        } catch (ArithmeticException e) {

            System.out.println("Inside catch");

        } finally {

            System.out.println("Inside finally");
        }

        System.out.println("Program completed");
    }
}
```


### Output:

Inside try
Inside catch
Inside finally
Program completed
Interactive try-catch-finally dry run
No exceptionHandledUnhandled
EXECUTION ORDER
1
Enter try block
↓
2
Exception occurs
↓
3
Execute matching catch
↓
4
Execute finally
↓
5
Continue program
The exception is handled, cleanup executes, and the program continues.
Does finally always execute?
Not in every situation.


### It may not execute when:

- System.exit() terminates the JVM before it reaches finally.
- Runtime.getRuntime().halt() terminates the JVM.
- The JVM crashes.
- The executing code never completes, such as an infinite loop.
Finally with return statement

```java
public class Main {

    static int test() {

        try {
            return 10;

        } finally {
            System.out.println("Finally executed");
        }
    }

    public static void main(String[] args) {

        System.out.println(test());
    }
}
```


### Output:

Finally executed
10
Java evaluates the return value, executes the finally block and then returns the value.
Tricky interview example

```java
static int test() {

    try {
        return 10;

    } finally {
        return 20;
    }
}
```

Return value: 20

The return statement inside finally overrides the pending return from try.

Best practice: Never return from a finally block unnecessarily. It can hide exceptions and override return values.
