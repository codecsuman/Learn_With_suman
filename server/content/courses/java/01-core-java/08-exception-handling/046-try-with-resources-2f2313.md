---
{
  "schemaVersion": 1,
  "id": "java-core-java-exception-handling-try-with-resources-2f23134843",
  "slug": "try-with-resources",
  "title": "Try-with-Resources",
  "order": 46,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 868,
  "sourceEndLine": 1121,
  "sourceHeading": "Try-with-Resources"
}
---
### 8. Try-with-Resources


### 8.1 What is try-with-resources?

Try-with-resources is a feature introduced in Java 7 that automatically closes resources after they are used, even if an exception occurs.

A resource is an object that should be closed after completing an operation.
Examples of resources
- FileReader
- BufferedReader
- FileInputStream
- FileOutputStream
- Scanner
- JDBC Connection
- JDBC Statement
- JDBC ResultSet

### 8.2 Traditional resource handling

Before try-with-resources, developers commonly used a finally block to close resources manually.

```java
import java.io.FileReader;
import java.io.IOException;

public class Main {
    public static void main(String[] args) {

        FileReader reader = null;

        try {

            reader = new FileReader("data.txt");

            System.out.println("File opened");

        } catch (IOException e) {

            System.out.println(e.getMessage());

        } finally {

            if (reader != null) {

                try {

                    reader.close();

                } catch (IOException e) {

                    System.out.println(e.getMessage());
                }
            }
        }
    }
}
```

Problems with this approach
- Requires more code.
- Developers might forget to close resources.
- Requires additional exception handling.
- Becomes complicated when multiple resources are involved.
- Improper cleanup can cause resource leaks.

### 8.3 Using try-with-resources


### Syntax


```java
try (ResourceType resource = new ResourceType()) {

    // Use resource

} catch (Exception e) {

    // Handle exception
}
```


### Example


```java
import java.io.FileReader;
import java.io.IOException;

public class Main {
    public static void main(String[] args) {

        try (FileReader reader = new FileReader("data.txt")) {

            System.out.println("File opened successfully");

        } catch (IOException e) {

            System.out.println("File operation failed");
        }
    }
}
```


### Notice that we did not call:


```java
reader.close();
```

Java automatically calls it when execution leaves the try block.

### 8.4 Reading a file using BufferedReader


### Suppose data.txt contains:

Java
Data Structures
Algorithms
Placement Preparation
Complete program

```java
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.IOException;

public class Main {
    public static void main(String[] args) {

        try (BufferedReader reader =
                new BufferedReader(new FileReader("data.txt"))) {

            String line;

            // Read the file line by line
            while ((line = reader.readLine()) != null) {

                System.out.println(line);
            }

        } catch (IOException e) {

            System.out.println(e.getMessage());
        }
    }
}
```


### Output:

Java
Data Structures
Algorithms
Placement Preparation

### 8.5 AutoCloseable interface

For an object to be used with try-with-resources, its class must implement the AutoCloseable interface directly or indirectly.

```java
public interface AutoCloseable {

    void close() throws Exception;
}
```

Creating your own closeable resource

```java
class MyResource implements AutoCloseable {

    public MyResource() {

        System.out.println("Resource opened");
    }

    public void performTask() {

        System.out.println("Task performed");
    }

    @Override
    public void close() {

        System.out.println("Resource closed");
    }
}

public class Main {
    public static void main(String[] args) {

        try (MyResource resource = new MyResource()) {

            resource.performTask();
        }
    }
}
```


### Output:

Resource opened
Task performed
Resource closed

### 8.6 Multiple resources

Multiple resources can be declared using semicolons.

```java
try (
    FileReader reader = new FileReader("input.txt");
```

    FileWriter writer = new FileWriter(&quot;output.txt&quot;)
) {


```java
    int character;

    while ((character = reader.read()) != -1) {

        writer.write(character);
    }

} catch (IOException e) {

    System.out.println(e.getMessage());
}
```


### Import the following classes when running this example:


```java
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
```

Resource closing order
Resources are closed in the reverse order of their initialization.
Opening order

### 1. FileReader

↓

### 2. FileWriter

Closing order

### 1. FileWriter

↓

### 2. FileReader

Last opened, first closed.

### 8.7 Suppressed exceptions

Suppose an exception occurs inside the try block and another exception occurs while closing the resource.

Which exception will Java report?

The exception from the try block remains the primary exception. The exception from the resource&#x27;s close() method becomes a suppressed exception.

```java
class MyResource implements AutoCloseable {

    @Override
    public void close() throws Exception {

        throw new Exception("Closing exception");
    }
}

public class Main {
    public static void main(String[] args) {

        try (MyResource resource = new MyResource()) {

            throw new Exception("Main exception");

        } catch (Exception e) {

            System.out.println(e.getMessage());

            for (Throwable suppressed : e.getSuppressed()) {

                System.out.println(suppressed.getMessage());
            }
        }
    }
}
```


### Output:

Main exception
Closing exception
This is an important advanced Java interview topic.

### 8.8 Java 7 vs Java 9 syntax

Java 7 allows resources to be declared inside the resource specification.

```java
try (FileReader reader = new FileReader("data.txt")) {

    // Use reader
}
```

Java 9 introduced the ability to reference previously declared final or effectively final resource variables.
FileReader reader = new FileReader(&quot;data.txt&quot;);


```java
try (reader) {

    // Use reader
}
```

Both examples require appropriate handling or declaration of IOException in the surrounding method.

### 8.9 Traditional try-finally vs try-with-resources


| Feature | Try-finally | Try-with-resources |
| --- | --- | --- |
| Resource closing | Manual | Automatic |
| Code length | More | Less |
| Resource leak risk | Higher if implemented incorrectly | Lower |
| Multiple resources | More complicated | Easier |
| Suppressed exceptions | Requires manual handling | Automatically preserved |
| AutoCloseable required | No | Yes |
| Recommended for resource management | Situational | Generally yes |
