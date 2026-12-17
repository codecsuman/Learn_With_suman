---
{
  "schemaVersion": 1,
  "id": "java-core-java-exception-handling-9-exception-propagation",
  "slug": "9-exception-propagation",
  "title": "8.9 Exception Propagation",
  "order": 128,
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
## 8.9 Exception Propagation

### What is Exception Propagation?

When a method does not handle an exception, Java passes it back through the calling methods until it finds a matching exception handler.

### Example

```java
public class Main {

    static void methodC() {

        int a = 10;
        int b = 0;

        System.out.println(a / b);
    }

    static void methodB() {

        methodC();
    }

    static void methodA() {

        methodB();
    }

    public static void main(String[] args) {

        try {

            methodA();

        } catch (ArithmeticException e) {

            System.out.println("Exception handled in main");
        }
    }
}
```

**Output**

```text
Exception handled in main
```

### Execution Flow

```mermaid
flowchart TD
    A["main"] --> B["methodA"]
    B --> C["methodB"]
    C --> D["methodC"]
    D --> E["ArithmeticException"]
    E --> F["Leave methodC"]
    F --> G["Leave methodB"]
    G --> H["Leave methodA"]
    H --> I["Handled in main"]
```

The process of leaving method calls during exception propagation is called **stack unwinding**.

Checked exceptions also propagate, provided the required declarations or handling are present.
