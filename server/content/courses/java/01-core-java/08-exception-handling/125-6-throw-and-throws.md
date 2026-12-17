---
{
  "schemaVersion": 1,
  "id": "java-core-java-exception-handling-6-throw-and-throws",
  "slug": "6-throw-and-throws",
  "title": "8.6 Throw and Throws",
  "order": 125,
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
## 8.6 Throw and Throws

### throw Keyword

The `throw` keyword explicitly throws an exception object.

```java
public class Main {

    static void checkAge(int age) {

        if (age < 18) {

            throw new IllegalArgumentException(
                "Age must be at least 18"
            );
        }

        System.out.println("Eligible");
    }

    public static void main(String[] args) {

        checkAge(15);
    }
}
```

**Output**

```text
java.lang.IllegalArgumentException: Age must be at least 18
```

### throws Keyword

The `throws` keyword declares exceptions that a method may propagate to its caller.

```java
import java.io.*;

public class Main {

    static void readFile() throws IOException {

        try (FileReader file = new FileReader("data.txt")) {
            System.out.println(file.read());
        }
    }

    public static void main(String[] args) {

        try {

            readFile();

        } catch (IOException e) {

            System.out.println("File operation failed");
        }
    }
}
```

### throw vs throws

| Feature | throw | throws |
|---|---|---|
| Purpose | Explicitly throws an exception | Declares possible exceptions |
| Location | Inside method or block | Method declaration |
| Followed by | Exception object | Exception class names |
| Multiple exceptions | One object per execution | Multiple types allowed |
| Example | `throw new IOException()` | `throws IOException` |
