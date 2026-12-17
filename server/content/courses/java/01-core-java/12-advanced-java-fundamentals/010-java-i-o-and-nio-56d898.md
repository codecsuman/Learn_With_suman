---
{
  "schemaVersion": 1,
  "id": "java-core-java-advanced-java-fundamentals-java-i-o-and-nio-56d898a080",
  "slug": "java-i-o-and-nio",
  "title": "Java I/O and NIO",
  "order": 10,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 4169,
  "sourceEndLine": 4234,
  "sourceHeading": "Java I/O and NIO"
}
---
### 12.10 Java I/O and NIO

Java I/O
Traditional Java I/O handles data using streams.

There are two primary stream categories.
Java I/O
Byte streams
Binary dataInputStream

OutputStream

FileInputStream

FileOutputStream
Images, audio, binary files
Character streams
Text dataReader

Writer

FileReader

FileWriter
Text files, character data
Buffered streams
Buffered streams reduce frequent direct I/O operations.
BufferedInputStream input =
    new BufferedInputStream(
        new FileInputStream(&quot;image.png&quot;)
    );
BufferedReader reader =
    new BufferedReader(
        new FileReader(&quot;data.txt&quot;)
    );
Both resources should be closed after use.
Java NIO
NIO provides APIs for buffers, channels, selectors and file operations.

```java
import java.nio.file.*;
```

Modern file operations
Path path = Path.of(&quot;data.txt&quot;);


```java
Files.writeString(path, "Learning Java");

String content = Files.readString(path);

System.out.println(content);
```

The example uses Java 11+ APIs and requires handling or declaring IOException.
Other useful methods

```java
Files.exists(path);

Files.size(path);

Files.copy(source, destination);

Files.move(source, destination);

Files.deleteIfExists(path);

Files.readAllLines(path);
```

I/O vs NIO

| Java I/O | Java NIO |
| --- | --- |
| Stream-oriented APIs | Buffer/channel-oriented APIs and modern file utilities |
| Traditional blocking operations | Supports blocking and non-blocking operations where applicable |
| InputStream, Reader | Channel, Buffer, Selector, Path |
| Straightforward stream processing | Advanced and convenient file/network operations |

Not all NIO operations are non-blocking. Standard Files operations are generally synchronous.
