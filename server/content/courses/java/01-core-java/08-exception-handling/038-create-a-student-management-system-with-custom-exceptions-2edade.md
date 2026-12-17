---
{
  "schemaVersion": 1,
  "id": "java-core-java-exception-handling-create-a-student-management-system-with-custo-2edadef9e0",
  "slug": "create-a-student-management-system-with-custom-exceptions",
  "title": "Create a student management system with custom exceptions.",
  "order": 38,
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

Keep records in a map keyed by student ID. Validate identity and marks before inserting, and reject duplicates explicitly.

## Complete Java solution

Save as `Main.java`; run `javac Main.java` and `java Main` with Java 17 or later. Inputs are fixed examples so the output is reproducible.

```java
import java.util.*;
import java.io.*;
import java.nio.file.*;
import java.nio.charset.StandardCharsets;
import java.sql.*;

public class Main {
static class StudentException extends Exception {
    StudentException(String message) { super(message); }
}
static class Students {
    final Map<Integer, String> names = new HashMap<>();
    void add(int id, String name, int marks) throws StudentException {
        if (id <= 0 || name == null || name.isBlank() || marks < 0 || marks > 100) throw new StudentException("Invalid student");
        if (names.containsKey(id)) throw new StudentException("Duplicate student");
        names.put(id, name);
    }
}
    public static void main(String[] args) throws Exception {
Students students = new Students(); students.add(1, "Asha", 90);
try { students.add(1, "Ravi", 80); } catch (StudentException e) { System.out.println(e.getMessage()); }
System.out.println(students.names.get(1));
    }
}
```

## Expected output and dry run

```text
Duplicate student
Asha
```

Read the statements in execution order: setup creates the input/state, the operation either completes or transfers control to the nearest compatible catch, and execution then continues after that handler. In try-with-resources, closing happens before the enclosing catch; in try-finally, finally runs before returning or propagating.

## Code explanation and edge cases

Test null names, blank names and marks boundaries. Failure must leave the previous student unchanged.

Exception creation records a stack trace: its cost depends on call-stack depth. Ordinary validation shown here is constant work; loops process their tokens or records linearly. File readers/copying are linear in bytes read and use a bounded buffer (word counting additionally uses memory proportional to one line). Collections use expected constant-time map/set access; their storage grows with inserted records. JDBC cost depends on the database plan and returned rows, not just Java statement count.

## Independent practice

Predict the output before running. Change the boundary input described above, explain which handler runs, and implement the exercise again without copying. For stateful examples assert that failed operations leave existing state unchanged.

Resource semantics: [Oracle Java exception tutorial](https://docs.oracle.com/javase/tutorial/essential/exceptions/tryResourceClose.html). This is an original exercise answer authored at the owner's request; it is not recovered source-widget text.
