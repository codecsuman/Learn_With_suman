---
{
  "schemaVersion": 1,
  "id": "java-core-java-advanced-java-fundamentals-10-java-i-o-and-nio",
  "slug": "10-java-i-o-and-nio",
  "title": "12.10 Java I/O and NIO",
  "order": 31,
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
## 12.10 Java I/O and NIO

### Java I/O

Java I/O provides stream-based input and output operations.

#### Byte streams

Used for binary data.

- FileInputStream
- FileOutputStream
- BufferedInputStream
- BufferedOutputStream

#### Character streams

Used for text data.

- FileReader
- FileWriter
- BufferedReader
- BufferedWriter

### Java NIO

NIO provides buffers, channels, selectors and modern filesystem APIs.

```java
import java.nio.file.*;
```

### Write using NIO

```java
Path path = Path.of("student.txt");

Files.writeString(path, "Learning Java");
```

### Read using NIO

```java
String content = Files.readString(path);

System.out.println(content);
```

### Append content

```java
Files.writeString(
    path,
    "\nLearning DSA",
    StandardOpenOption.APPEND
);
```

### Copy a file

```java
Files.copy(
    Path.of("student.txt"),
    Path.of("backup.txt"),
    StandardCopyOption.REPLACE_EXISTING
);
```

These filesystem operations require appropriate `IOException` handling.

### I/O vs NIO

| Java I/O | Java NIO |
|---|---|
| Stream-oriented | Buffer and channel-oriented APIs |
| Primarily blocking | Supports blocking and non-blocking operations |
| InputStream and OutputStream | Channels and Buffers |
| File and Reader/Writer | Path and Files |
| Traditional file processing | Modern file and network processing |

Regular `Files.readString()` and `Files.writeString()` operations are still blocking.
