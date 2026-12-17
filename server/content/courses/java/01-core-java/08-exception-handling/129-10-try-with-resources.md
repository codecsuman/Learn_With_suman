---
{
  "schemaVersion": 1,
  "id": "java-core-java-exception-handling-10-try-with-resources",
  "slug": "10-try-with-resources",
  "title": "8.10 Try-With-Resources",
  "order": 129,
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
## 8.10 Try-With-Resources

### What is Try-With-Resources?

Introduced in Java 7, try-with-resources automatically closes resources after their use.

Examples of resources:

- FileReader
- BufferedReader
- FileInputStream
- Database connections
- PreparedStatement
- InputStream
- Scanner

Resources must implement `AutoCloseable` or a subtype such as `Closeable`.

### Traditional Approach

```java
FileReader file = new FileReader("data.txt");

try {

    System.out.println(file.read());

} finally {

    file.close();
}
```

The enclosing method must handle or declare `IOException`.

### Try-With-Resources Approach

```java
import java.io.*;

public class Main {
    public static void main(String[] args) {

        try (
            BufferedReader reader =
                new BufferedReader(
                    new FileReader("data.txt")
                )
        ) {

            String line;

            while ((line = reader.readLine()) != null) {

                System.out.println(line);
            }

        } catch (IOException e) {

            System.out.println(e.getMessage());
        }
    }
}
```

### Advantages

- Automatic resource management.
- Reduces resource leaks.
- Less manual cleanup code.
- Resources close even when an exception occurs.
- Multiple resources close in reverse declaration order.
- Cleanup exceptions can be preserved as suppressed exceptions.
