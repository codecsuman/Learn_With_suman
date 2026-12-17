---
{
  "schemaVersion": 1,
  "id": "java-core-java-exception-handling-create-an-invalidpasswordexception-5211533167",
  "slug": "create-an-invalidpasswordexception",
  "title": "Create an InvalidPasswordException.",
  "order": 20,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "Level 2 — Intermediate",
  "difficulty": "intermediate",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---


<!-- owner-authorized-completion:2026-12-18 -->

## Problem and approach

A domain-specific checked exception keeps password-validation failures distinct from unexpected runtime errors.

## Complete Java solution

Save as `Main.java`; run `javac Main.java` and `java Main` with Java 17 or later. Inputs are fixed examples so the output is reproducible.

```java
import java.util.*;
import java.io.*;
import java.nio.file.*;
import java.nio.charset.StandardCharsets;
import java.sql.*;

public class Main {
static class InvalidPasswordException extends Exception {
    InvalidPasswordException(String message) { super(message); }
}
static void checkPassword(String value) throws InvalidPasswordException {
    if (value == null || value.length() < 8) throw new InvalidPasswordException("Invalid password length");
}
    public static void main(String[] args) throws Exception {
try { checkPassword("abc"); } catch (InvalidPasswordException e) { System.out.println(e.getMessage()); }
    }
}
```

## Expected output and dry run

```text
Invalid password length
```

Read the statements in execution order: setup creates the input/state, the operation either completes or transfers control to the nearest compatible catch, and execution then continues after that handler. In try-with-resources, closing happens before the enclosing catch; in try-finally, finally runs before returning or propagating.

## Code explanation and edge cases

Test null, length seven and length eight; do not include the rejected password in the message.

Exception creation records a stack trace: its cost depends on call-stack depth. Ordinary validation shown here is constant work; loops process their tokens or records linearly. File readers/copying are linear in bytes read and use a bounded buffer (word counting additionally uses memory proportional to one line). Collections use expected constant-time map/set access; their storage grows with inserted records. JDBC cost depends on the database plan and returned rows, not just Java statement count.

## Independent practice

Predict the output before running. Change the boundary input described above, explain which handler runs, and implement the exercise again without copying. For stateful examples assert that failed operations leave existing state unchanged.

Resource semantics: [Oracle Java exception tutorial](https://docs.oracle.com/javase/tutorial/essential/exceptions/tryResourceClose.html). This is an original exercise answer authored at the owner's request; it is not recovered source-widget text.
