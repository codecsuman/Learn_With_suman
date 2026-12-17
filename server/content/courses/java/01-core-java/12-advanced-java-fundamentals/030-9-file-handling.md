---
{
  "schemaVersion": 1,
  "id": "java-core-java-advanced-java-fundamentals-9-file-handling",
  "slug": "9-file-handling",
  "title": "12.9 File Handling",
  "order": 30,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Advanced Java"
  ],
  "role": "lesson",
  "topicGroup": "Advanced Java Fundamentals",
  "difficulty": "intermediate"
}
---
## 12.9 File Handling

Java provides APIs to create, read, update and delete files.

### Create a file

```java
import java.io.File;
import java.io.IOException;

public class Main {

    public static void main(String[] args)
            throws IOException {

        File file = new File("student.txt");

        if (file.createNewFile()) {
            System.out.println("File created");
        } else {
            System.out.println("File already exists");
        }
    }
}
```

### Write to a file

```java
import java.io.FileWriter;
import java.io.IOException;
import java.nio.charset.StandardCharsets;

public class Main {

    public static void main(String[] args)
            throws IOException {

        try (FileWriter writer = new FileWriter(
                "student.txt", StandardCharsets.UTF_8)) {

            writer.write("Name: Suman\n");
            writer.write("Course: Java\n");
        }

        System.out.println("Data written");
    }
}
```

### Read from a file

```java
import java.io.*;
import java.nio.charset.StandardCharsets;

public class Main {

    public static void main(String[] args)
            throws IOException {

        try (BufferedReader reader =
                 new BufferedReader(
                     new FileReader(
                         "student.txt",
                         StandardCharsets.UTF_8
                     )
                 )) {

            String line;

            while ((line = reader.readLine()) != null) {

                System.out.println(line);
            }
        }
    }
}
```

### File methods

| Method | Purpose |
|---|---|
| `createNewFile()` | Create file |
| `exists()` | Check existence |
| `getName()` | Get filename |
| `getAbsolutePath()` | Get absolute path |
| `length()` | Get file size in bytes |
| `mkdir()` | Create directory |
| `mkdirs()` | Create directory hierarchy |
| `delete()` | Delete a file or empty directory |
