---
{
  "schemaVersion": 1,
  "id": "java-core-java-exception-handling-demonstrate-suppressed-exceptions-a1c1166816",
  "slug": "demonstrate-suppressed-exceptions",
  "title": "Demonstrate suppressed exceptions.",
  "order": 35,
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

When both the body and close throw, try-with-resources keeps the body exception as primary and attaches close failures as suppressed exceptions.

## Complete Java solution

Save as `Main.java`; run `javac Main.java` and `java Main` with Java 17 or later. Inputs are fixed examples so the output is reproducible.

```java
import java.util.*;
import java.io.*;
import java.nio.file.*;
import java.nio.charset.StandardCharsets;
import java.sql.*;

public class Main {
static class BrokenResource implements AutoCloseable {
    public void close() throws IOException { throw new IOException("close failure"); }
}
    public static void main(String[] args) throws Exception {
try (BrokenResource resource = new BrokenResource()) { throw new IOException("body failure"); }
catch (IOException e) {
    System.out.println(e.getMessage());
    System.out.println(e.getSuppressed()[0].getMessage());
}
    }
}
```

## Expected output and dry run

```text
body failure
close failure
```

Read the statements in execution order: setup creates the input/state, the operation either completes or transfers control to the nearest compatible catch, and execution then continues after that handler. In try-with-resources, closing happens before the enclosing catch; in try-finally, finally runs before returning or propagating.

## Code explanation and edge cases

Without a body failure the close exception becomes the primary exception. Multiple resources close in reverse declaration order.

Exception creation records a stack trace: its cost depends on call-stack depth. Ordinary validation shown here is constant work; loops process their tokens or records linearly. File readers/copying are linear in bytes read and use a bounded buffer (word counting additionally uses memory proportional to one line). Collections use expected constant-time map/set access; their storage grows with inserted records. JDBC cost depends on the database plan and returned rows, not just Java statement count.

## Independent practice

Predict the output before running. Change the boundary input described above, explain which handler runs, and implement the exercise again without copying. For stateful examples assert that failed operations leave existing state unchanged.

Resource semantics: [Oracle Java exception tutorial](https://docs.oracle.com/javase/tutorial/essential/exceptions/tryResourceClose.html). This is an original exercise answer authored at the owner's request; it is not recovered source-widget text.
