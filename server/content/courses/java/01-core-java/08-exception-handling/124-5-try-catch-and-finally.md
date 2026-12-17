---
{
  "schemaVersion": 1,
  "id": "java-core-java-exception-handling-5-try-catch-and-finally",
  "slug": "5-try-catch-and-finally",
  "title": "8.5 Try, Catch and Finally",
  "order": 124,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Exception Handling"
  ],
  "role": "lesson",
  "topicGroup": "Exception Handling",
  "difficulty": "intermediate"
}
---
## 8.5 Try, Catch and Finally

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

### try Block

Contains operations that might throw an exception.

### catch Block

Handles a matching exception thrown inside the try block.

### finally Block

Normally executes whether an exception occurs or the try block completes successfully.

### Complete Example

```java
public class Main {
    public static void main(String[] args) {

        try {

            System.out.println("Try block started");

            int a = 10;
            int b = 0;

            System.out.println(a / b);

        } catch (ArithmeticException e) {

            System.out.println("Division by zero");

        } finally {

            System.out.println("Finally block executed");
        }

        System.out.println("Program completed");
    }
}
```

**Output**

```text
Try block started
Division by zero
Finally block executed
Program completed
```

### Execution Flow

```mermaid
flowchart TD
    A["Start"] --> B["Try block"]
    B --> C{"Exception occurs?"}
    C -->|No| D["Finally block"]
    C -->|Yes| E{"Matching catch?"}
    E -->|Yes| F["Catch block"]
    F --> D
    D --> G["Continue execution"]
    E -->|No| H["Finally block"]
    H --> I["Propagate exception"]
```

### When May finally Not Execute?

- The JVM is forcibly terminated.
- `System.exit()` successfully terminates the JVM.
- The process crashes.
- Execution never leaves the try block.

### Important Interview Example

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

**Output**

```text
Finally executed
10
```

Avoid returning from a finally block because it can override earlier return values and suppress exceptions.
