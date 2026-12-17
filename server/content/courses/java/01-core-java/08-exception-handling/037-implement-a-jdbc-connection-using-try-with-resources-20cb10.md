---
{
  "schemaVersion": 1,
  "id": "java-core-java-exception-handling-implement-a-jdbc-connection-using-try-with-re-20cb10b9ab",
  "slug": "implement-a-jdbc-connection-using-try-with-resources",
  "title": "Implement a JDBC connection using try-with-resources.",
  "order": 37,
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

Connection, PreparedStatement and ResultSet each own resources. Nest their lifetimes and bind parameters instead of concatenating user input. This example needs a JDBC driver and an externally configured database.

## Complete Java solution

Save as `Main.java`; run `javac Main.java` and `java Main` with Java 17 or later. Inputs are fixed examples so the output is reproducible.

```java
import java.util.*;
import java.io.*;
import java.nio.file.*;
import java.nio.charset.StandardCharsets;
import java.sql.*;

public class Main {
static void query(String url, String user, String password) throws SQLException {
    try (Connection connection = DriverManager.getConnection(url, user, password);
         PreparedStatement statement = connection.prepareStatement("SELECT name FROM students WHERE id = ?")) {
        statement.setInt(1, 1);
        try (ResultSet rows = statement.executeQuery()) {
            while (rows.next()) System.out.println(rows.getString("name"));
        }
    }
}
    public static void main(String[] args) throws Exception {
String url = System.getenv("DEMO_JDBC_URL");
if (url == null) { System.out.println("Set DEMO_JDBC_URL to run the database query"); return; }
try { query(url, System.getenv("DEMO_JDBC_USER"), System.getenv("DEMO_JDBC_PASSWORD")); }
catch (SQLException e) { System.out.println("Database query failed; SQLState=" + e.getSQLState()); }
    }
}
```

## Expected output and dry run

```text
Set DEMO_JDBC_URL to run the database query
```

Read the statements in execution order: setup creates the input/state, the operation either completes or transfers control to the nearest compatible catch, and execution then continues after that handler. In try-with-resources, closing happens before the enclosing catch; in try-finally, finally runs before returning or propagating.

## Code explanation and edge cases

Requires students(id, name) and a matching driver on the classpath. The disconnected branch is tested; a real database integration run is separate. Never print passwords.

Exception creation records a stack trace: its cost depends on call-stack depth. Ordinary validation shown here is constant work; loops process their tokens or records linearly. File readers/copying are linear in bytes read and use a bounded buffer (word counting additionally uses memory proportional to one line). Collections use expected constant-time map/set access; their storage grows with inserted records. JDBC cost depends on the database plan and returned rows, not just Java statement count.

## Independent practice

Predict the output before running. Change the boundary input described above, explain which handler runs, and implement the exercise again without copying. For stateful examples assert that failed operations leave existing state unchanged.

Resource semantics: [Oracle Java exception tutorial](https://docs.oracle.com/javase/tutorial/essential/exceptions/tryResourceClose.html). This is an original exercise answer authored at the owner's request; it is not recovered source-widget text.
