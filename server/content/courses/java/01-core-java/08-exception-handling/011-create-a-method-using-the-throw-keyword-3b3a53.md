---
{
  "schemaVersion": 1,
  "id": "java-core-java-exception-handling-create-a-method-using-the-throw-keyword-3b3a532717",
  "slug": "create-a-method-using-the-throw-keyword",
  "title": "Create a method using the throw keyword.",
  "order": 11,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "Level 1 — Beginner",
  "difficulty": "beginner",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---


<!-- owner-authorized-completion:2026-12-18 -->

## Problem and approach

throw raises one exception instance. throws declares possible checked failures in a method signature; they are different mechanisms.

## Complete Java solution

Save as `Main.java`; run `javac Main.java` and `java Main` with Java 17 or later. Inputs are fixed examples so the output is reproducible.

```java
import java.util.*;
import java.io.*;
import java.nio.file.*;
import java.nio.charset.StandardCharsets;
import java.sql.*;

public class Main {
static int positive(int n) {
    if (n <= 0) throw new IllegalArgumentException("Must be positive");
    return n;
}
    public static void main(String[] args) throws Exception {
try { positive(0); } catch (IllegalArgumentException e) { System.out.println(e.getMessage()); }
System.out.println(positive(7));
    }
}
```

## Expected output and dry run

```text
Must be positive
7
```

Read the statements in execution order: setup creates the input/state, the operation either completes or transfers control to the nearest compatible catch, and execution then continues after that handler. In try-with-resources, closing happens before the enclosing catch; in try-finally, finally runs before returning or propagating.

## Code explanation and edge cases

Test zero, negative and positive inputs. The validation contract here excludes zero.

Exception creation records a stack trace: its cost depends on call-stack depth. Ordinary validation shown here is constant work; loops process their tokens or records linearly. File readers/copying are linear in bytes read and use a bounded buffer (word counting additionally uses memory proportional to one line). Collections use expected constant-time map/set access; their storage grows with inserted records. JDBC cost depends on the database plan and returned rows, not just Java statement count.

## Independent practice

Predict the output before running. Change the boundary input described above, explain which handler runs, and implement the exercise again without copying. For stateful examples assert that failed operations leave existing state unchanged.

Resource semantics: [Oracle Java exception tutorial](https://docs.oracle.com/javase/tutorial/essential/exceptions/tryResourceClose.html). This is an original exercise answer authored at the owner's request; it is not recovered source-widget text.
