---
{
  "schemaVersion": 1,
  "id": "java-core-java-exception-handling-1-introduction-to-exception-handling",
  "slug": "1-introduction-to-exception-handling",
  "title": "8.1 Introduction to Exception Handling",
  "order": 120,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Exception Handling"
  ],
  "role": "lesson",
  "topicGroup": "Exception Handling",
  "difficulty": "beginner"
}
---
## 8.1 Introduction to Exception Handling

### What is an Exception?

An exception is an event that occurs during program execution and interrupts the normal flow of instructions.

### Example Without Exception Handling

```java
public class Main {
    public static void main(String[] args) {

        int a = 10;
        int b = 0;

        System.out.println(a / b);

        System.out.println("Program completed");
    }
}
```

**Output**

```text
Exception in thread "main"
java.lang.ArithmeticException: / by zero
```

The remaining statement does not execute because the exception is unhandled.

### Example With Exception Handling

```java
public class Main {
    public static void main(String[] args) {

        try {
            int a = 10;
            int b = 0;

            System.out.println(a / b);

        } catch (ArithmeticException e) {

            System.out.println("Cannot divide by zero");
        }

        System.out.println("Program completed");
    }
}
```

**Output**

```text
Cannot divide by zero
Program completed
```

### Benefits of Exception Handling

- Maintains normal execution where recovery is possible.
- Separates error-handling logic.
- Provides meaningful error messages.
- Helps debug problems.
- Supports resource cleanup.
- Improves application reliability.
