---
{
  "schemaVersion": 1,
  "id": "java-core-java-advanced-java-fundamentals-file-handling-3fd908e079",
  "slug": "file-handling",
  "title": "File handling",
  "order": 9,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 4104,
  "sourceEndLine": 4168,
  "sourceHeading": "File Handling"
}
---
### 12.9 File Handling

Java supports reading, writing, creating and deleting files.
Create a file

```java
import java.io.File;
import java.io.IOException;

public class Main {

    public static void main(String[] args)
            throws IOException {

        File file = new File("data.txt");

        if (file.createNewFile()) {

            System.out.println("File created");

        } else {

            System.out.println("File already exists");
        }
    }
}
```

Write to a file

```java
import java.io.FileWriter;
import java.io.IOException;

try (FileWriter writer = new FileWriter("data.txt")) {

    writer.write("Learning Java");

} catch (IOException e) {

    System.out.println(e.getMessage());
}
```

By default, FileWriter overwrites an existing file.


### Append mode:

FileWriter writer = new FileWriter(&quot;data.txt&quot;, true);
The writer should be closed after use, preferably with try-with-resources.
Read a file
try (BufferedReader reader =
        new BufferedReader(new FileReader(&quot;data.txt&quot;))) {


```java
    String line;

    while ((line = reader.readLine()) != null) {

        System.out.println(line);
    }

} catch (IOException e) {

    System.out.println(e.getMessage());
}
```

Important file operations

| Method | Purpose |
| --- | --- |
| exists() | Check if file exists |
| isFile() | Check if regular file |
| isDirectory() | Check if directory |
| length() | File size |
| mkdir() | Create directory |
| mkdirs() | Create directories |
| delete() | Delete file |
| getAbsolutePath() | Retrieve absolute path |
