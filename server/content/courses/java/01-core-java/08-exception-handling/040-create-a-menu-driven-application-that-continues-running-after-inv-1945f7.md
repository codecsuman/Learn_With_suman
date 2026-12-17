---
{
  "schemaVersion": 1,
  "id": "java-core-java-exception-handling-create-a-menu-driven-application-that-continu-1945f7258f",
  "slug": "create-a-menu-driven-application-that-continues-running-after-invalid-input",
  "title": "Create a menu-driven application that continues running after invalid input.",
  "order": 40,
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

Read a whole line, parse it, and catch only the expected parse failure inside the loop. An invalid choice must not terminate the menu or consume the next valid command.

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
try (Scanner input = new Scanner("bad\n7\n1\n0\n")) {
    while (input.hasNextLine()) {
        try {
            int choice = Integer.parseInt(input.nextLine().trim());
            if (choice == 0) { System.out.println("Bye"); break; }
            if (choice == 1) System.out.println("Hello");
            else System.out.println("Unknown choice");
        } catch (NumberFormatException e) { System.out.println("Enter 0 or 1"); }
    }
}
    }
}
```

## Expected output and dry run

```text
Enter 0 or 1
Unknown choice
Hello
Bye
```

Read the statements in execution order: setup creates the input/state, the operation either completes or transfers control to the nearest compatible catch, and execution then continues after that handler. In try-with-resources, closing happens before the enclosing catch; in try-finally, finally runs before returning or propagating.

## Code explanation and edge cases

Test EOF, blank input and a quit command as the first line. Replace the fixture Scanner with System.in for interactive use.

Exception creation records a stack trace: its cost depends on call-stack depth. Ordinary validation shown here is constant work; loops process their tokens or records linearly. File readers/copying are linear in bytes read and use a bounded buffer (word counting additionally uses memory proportional to one line). Collections use expected constant-time map/set access; their storage grows with inserted records. JDBC cost depends on the database plan and returned rows, not just Java statement count.

## Independent practice

Predict the output before running. Change the boundary input described above, explain which handler runs, and implement the exercise again without copying. For stateful examples assert that failed operations leave existing state unchanged.

Resource semantics: [Oracle Java exception tutorial](https://docs.oracle.com/javase/tutorial/essential/exceptions/tryResourceClose.html). This is an original exercise answer authored at the owner's request; it is not recovered source-widget text.
