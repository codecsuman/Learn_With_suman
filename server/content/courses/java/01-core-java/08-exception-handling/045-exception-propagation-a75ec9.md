---
{
  "schemaVersion": 1,
  "id": "java-core-java-exception-handling-exception-propagation-a75ec9cd1e",
  "slug": "exception-propagation",
  "title": "Exception Propagation",
  "order": 45,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 681,
  "sourceEndLine": 867,
  "sourceHeading": "Exception Propagation"
}
---
### 7. Exception Propagation


### 7.1 What is exception propagation?

Exception propagation is the process of an exception moving from the method where it occurs to its calling methods through the call stack until a matching exception handler is found.

If no handler is found, the affected thread normally terminates.

### 7.2 Example


```java
public class Main {

    static void method3() {

        int result = 10 / 0;
    }

    static void method2() {

        method3();
    }

    static void method1() {

        method2();
    }

    public static void main(String[] args) {

        try {

            method1();

        } catch (ArithmeticException e) {

            System.out.println("Exception handled in main");
        }
    }
}
```


### Output:

Exception handled in main
Internal call stack
Method calls
main()
↓
method1()
↓
method2()
↓
method3()


### 10 / 0

Exception propagation
Handled in main()
↑
method1()
↑
method2()
↑
method3()

ArithmeticException
Methods are called downward, but an unhandled exception moves upward through the call stack.
Step-by-step execution

| Step | Operation |
| --- | --- |
| 1 | main() calls method1() |
| 2 | method1() calls method2() |
| 3 | method2() calls method3() |
| 4 | Division by zero occurs |
| 5 | No matching catch in method3() |
| 6 | Exception propagates to method2() |
| 7 | Exception propagates to method1() |
| 8 | Exception reaches main() |
| 9 | Matching catch handles the exception |


### 7.3 Checked exception propagation

Checked exceptions must be caught or declared as they propagate through calling methods.

```java
import java.io.IOException;

public class Main {

    static void method3() throws IOException {

        throw new IOException("File error");
    }

    static void method2() throws IOException {

        method3();
    }

    static void method1() throws IOException {

        method2();
    }

    public static void main(String[] args) {

        try {

            method1();

        } catch (IOException e) {

            System.out.println(e.getMessage());
        }
    }
}
```


### Output:

File error

### 7.4 Unchecked exception propagation

Unchecked exceptions propagate without requiring throws declarations.

```java
static void method1() {

    method2();
}

static void method2() {

    throw new ArithmeticException("Invalid calculation");
}
```

Both methods compile even without a throws ArithmeticException declaration.

### 7.5 Exception rethrowing

An exception can be caught and thrown again.

```java
public class Main {

    static void calculate() {

        try {

            int result = 10 / 0;

        } catch (ArithmeticException e) {

            System.out.println("Logging exception");

            throw e;
        }
    }

    public static void main(String[] args) {

        try {

            calculate();

        } catch (ArithmeticException e) {

            System.out.println("Handled in main");
        }
    }
}
```


### Output:

Logging exception
Handled in main
Rethrowing is useful when a method needs to perform some operation but cannot fully handle the failure itself.

### 7.6 Exception chaining

Exception chaining wraps an original exception inside another exception while preserving its cause.

```java
public class Main {

    static int convert(String value) {

        try {

            return Integer.parseInt(value);

        } catch (NumberFormatException e) {

            throw new IllegalArgumentException(
                "Unable to convert provided value", e
            );
        }
    }

    public static void main(String[] args) {

        try {

            convert("abc");

        } catch (IllegalArgumentException e) {

            System.out.println(e.getMessage());

            System.out.println(e.getCause());
        }
    }
}
```


### Output:

Unable to convert provided value
java.lang.NumberFormatException: For input string: &quot;abc&quot;
Exception chaining is especially useful in layered applications such as Spring Boot applications with controller, service and repository layers.
