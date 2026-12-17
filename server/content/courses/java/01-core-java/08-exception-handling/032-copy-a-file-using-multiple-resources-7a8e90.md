---
{
  "schemaVersion": 1,
  "id": "java-core-java-exception-handling-copy-a-file-using-multiple-resources-7a8e90ff46",
  "slug": "copy-a-file-using-multiple-resources",
  "title": "Copy a file using multiple resources.",
  "order": 32,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "Level 3 — Advanced and Real-World",
  "difficulty": "advanced",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---


<!-- owner-authorized-completion:2026-12-18 -->

## Problem and approach

Declare both streams in the resource header. They close in reverse order, including when copying fails. This byte-stream version works for binary files too.

## Complete Java solution

Save as `Main.java`; run `javac Main.java` and `java Main` with Java 17 or later. Inputs are fixed examples so the output is reproducible.

```java
import java.util.*;
import java.io.*;
import java.nio.file.*;
import java.nio.charset.StandardCharsets;
import java.sql.*;

public class Main {

    public static void main(String[] args) throws Exception {
Path source = Files.createTempFile("copy-in-", ".bin");
Path target = Files.createTempFile("copy-out-", ".bin");
try {
    Files.write(source, new byte[]{1, 2, 3});
    try (InputStream in = Files.newInputStream(source); OutputStream out = Files.newOutputStream(target)) {
        byte[] buffer = new byte[8192]; int count;
        while ((count = in.read(buffer)) != -1) out.write(buffer, 0, count);
    }
    System.out.println(Arrays.equals(Files.readAllBytes(source), Files.readAllBytes(target)));
} finally { Files.deleteIfExists(source); Files.deleteIfExists(target); }
    }
}
```

## Expected output and dry run

```text
true
```

Read the statements in execution order: setup creates the input/state, the operation either completes or transfers control to the nearest compatible catch, and execution then continues after that handler. In try-with-resources, closing happens before the enclosing catch; in try-finally, finally runs before returning or propagating.

## Code explanation and edge cases

Do not use the same file as both source and target; opening the output can truncate it. Handle IOExceptions at the application boundary.

Exception creation records a stack trace: its cost depends on call-stack depth. Ordinary validation shown here is constant work; loops process their tokens or records linearly. File readers/copying are linear in bytes read and use a bounded buffer (word counting additionally uses memory proportional to one line). Collections use expected constant-time map/set access; their storage grows with inserted records. JDBC cost depends on the database plan and returned rows, not just Java statement count.

## Independent practice

Predict the output before running. Change the boundary input described above, explain which handler runs, and implement the exercise again without copying. For stateful examples assert that failed operations leave existing state unchanged.

Resource semantics: [Oracle Java exception tutorial](https://docs.oracle.com/javase/tutorial/essential/exceptions/tryResourceClose.html). This is an original exercise answer authored at the owner's request; it is not recovered source-widget text.
