---
{
  "schemaVersion": 1,
  "id": "java-core-java-exception-handling-3-checked-and-unchecked-exceptions",
  "slug": "3-checked-and-unchecked-exceptions",
  "title": "8.3 Checked and Unchecked Exceptions",
  "order": 122,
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
## 8.3 Checked and Unchecked Exceptions

### 1. Checked Exceptions

Checked exceptions are subject to compile-time handling requirements.

Java requires the programmer to catch them or declare them using `throws`.

Examples:

- IOException
- FileNotFoundException
- SQLException
- ClassNotFoundException
- InterruptedException

### Example

```java
import java.io.FileReader;
import java.io.IOException;

public class Main {
    public static void main(String[] args) {

        try (FileReader file = new FileReader("data.txt")) {

            System.out.println("File opened");

        } catch (IOException e) {

            System.out.println("Unable to open or read file");
        }
    }
}
```

### 2. Unchecked Exceptions

Unchecked exceptions do not have mandatory compile-time handling requirements.

Examples:

- ArithmeticException
- NullPointerException
- ArrayIndexOutOfBoundsException
- NumberFormatException
- ClassCastException
- IllegalArgumentException

### Example

```java
int[] arr = {10, 20, 30};

System.out.println(arr[5]);
```

**Output**

```text
ArrayIndexOutOfBoundsException
```

### Checked vs Unchecked Exceptions

| Feature | Checked | Unchecked |
|---|---|---|
| Compiler requires handling or declaration | Yes | No |
| Occurs during execution | Yes | Yes |
| Common causes | External failures | Invalid operations or programming mistakes |
| Examples | IOException, SQLException | NullPointerException, ArithmeticException |
| Mandatory `throws` if propagated | Yes | No |

**Important:** Both types occur during runtime. The difference concerns compiler enforcement.
