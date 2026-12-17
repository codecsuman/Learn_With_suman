---
{
  "schemaVersion": 1,
  "id": "java-core-java-exception-handling-count-words-in-a-file-and-handle-file-related-c20848efc4",
  "slug": "count-words-in-a-file-and-handle-file-related-exceptions",
  "title": "Count words in a file and handle file-related exceptions.",
  "order": 33,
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

For this exercise a word is a nonempty whitespace-separated token. Process one line at a time instead of loading the whole file.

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
Path path = Files.createTempFile("words-", ".txt");
try {
    Files.writeString(path, "Java DSA\n  learn  now \n");
    long count = 0;
    try (BufferedReader reader = Files.newBufferedReader(path, StandardCharsets.UTF_8)) {
        String line;
        while ((line = reader.readLine()) != null) {
            line = line.trim();
            if (!line.isEmpty()) count += line.split("\\s+").length;
        }
    } catch (IOException e) { System.out.println("File error"); }
    System.out.println(count);
} finally { Files.deleteIfExists(path); }
    }
}
```

## Expected output and dry run

```text
4
```

Read the statements in execution order: setup creates the input/state, the operation either completes or transfers control to the nearest compatible catch, and execution then continues after that handler. In try-with-resources, closing happens before the enclosing catch; in try-finally, finally runs before returning or propagating.

## Code explanation and edge cases

Test blank files, blank lines and multiple spaces. Punctuation remains part of its token under this definition.

Exception creation records a stack trace: its cost depends on call-stack depth. Ordinary validation shown here is constant work; loops process their tokens or records linearly. File readers/copying are linear in bytes read and use a bounded buffer (word counting additionally uses memory proportional to one line). Collections use expected constant-time map/set access; their storage grows with inserted records. JDBC cost depends on the database plan and returned rows, not just Java statement count.

## Independent practice

Predict the output before running. Change the boundary input described above, explain which handler runs, and implement the exercise again without copying. For stateful examples assert that failed operations leave existing state unchanged.

Resource semantics: [Oracle Java exception tutorial](https://docs.oracle.com/javase/tutorial/essential/exceptions/tryResourceClose.html). This is an original exercise answer authored at the owner's request; it is not recovered source-widget text.
