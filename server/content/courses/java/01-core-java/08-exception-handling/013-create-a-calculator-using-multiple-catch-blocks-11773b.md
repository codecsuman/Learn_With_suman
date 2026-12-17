---
{
  "schemaVersion": 1,
  "id": "java-core-java-exception-handling-create-a-calculator-using-multiple-catch-bloc-11773bfc41",
  "slug": "create-a-calculator-using-multiple-catch-blocks",
  "title": "Create a calculator using multiple catch blocks.",
  "order": 13,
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

Parsing and dividing can fail for different reasons. Separate catch blocks provide distinct recovery messages; place specific subclasses before broader superclasses.

## Complete Java solution

Save as `Main.java`; run `javac Main.java` and `java Main` with Java 17 or later. Inputs are fixed examples so the output is reproducible.

```java
import java.util.*;
import java.io.*;
import java.nio.file.*;
import java.nio.charset.StandardCharsets;
import java.sql.*;

public class Main {
static void divide(String left, String right) {
    try { System.out.println(Integer.parseInt(left) / Integer.parseInt(right)); }
    catch (NumberFormatException e) { System.out.println("Invalid number"); }
    catch (ArithmeticException e) { System.out.println("Zero divisor"); }
}
    public static void main(String[] args) throws Exception {
divide("x", "2"); divide("8", "0"); divide("8", "2");
    }
}
```

## Expected output and dry run

```text
Invalid number
Zero divisor
4
```

Read the statements in execution order: setup creates the input/state, the operation either completes or transfers control to the nearest compatible catch, and execution then continues after that handler. In try-with-resources, closing happens before the enclosing catch; in try-finally, finally runs before returning or propagating.

## Code explanation and edge cases

Both operands are integer strings; integer division truncates. Test negatives and overflow separately if exact arithmetic is required.

Exception creation records a stack trace: its cost depends on call-stack depth. Ordinary validation shown here is constant work; loops process their tokens or records linearly. File readers/copying are linear in bytes read and use a bounded buffer (word counting additionally uses memory proportional to one line). Collections use expected constant-time map/set access; their storage grows with inserted records. JDBC cost depends on the database plan and returned rows, not just Java statement count.

## Independent practice

Predict the output before running. Change the boundary input described above, explain which handler runs, and implement the exercise again without copying. For stateful examples assert that failed operations leave existing state unchanged.

Resource semantics: [Oracle Java exception tutorial](https://docs.oracle.com/javase/tutorial/essential/exceptions/tryResourceClose.html). This is an original exercise answer authored at the owner's request; it is not recovered source-widget text.
