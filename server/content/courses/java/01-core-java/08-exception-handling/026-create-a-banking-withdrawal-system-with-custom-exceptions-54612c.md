---
{
  "schemaVersion": 1,
  "id": "java-core-java-exception-handling-create-a-banking-withdrawal-system-with-custo-54612c1189",
  "slug": "create-a-banking-withdrawal-system-with-custom-exceptions",
  "title": "Create a banking withdrawal system with custom exceptions.",
  "order": 26,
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

Use integer cents for money in this console exercise. Validate the amount and funds before changing the balance, so failure leaves state unchanged.

## Complete Java solution

Save as `Main.java`; run `javac Main.java` and `java Main` with Java 17 or later. Inputs are fixed examples so the output is reproducible.

```java
import java.util.*;
import java.io.*;
import java.nio.file.*;
import java.nio.charset.StandardCharsets;
import java.sql.*;

public class Main {
static class InsufficientFundsException extends Exception {
    InsufficientFundsException() { super("Insufficient funds"); }
}
static class Account {
    private long cents = 10000;
    void withdraw(long amount) throws InsufficientFundsException {
        if (amount <= 0) throw new IllegalArgumentException("Amount must be positive");
        if (amount > cents) throw new InsufficientFundsException();
        cents -= amount;
    }
}
    public static void main(String[] args) throws Exception {
Account a = new Account();
a.withdraw(2500);
try { a.withdraw(8000); } catch (InsufficientFundsException e) { System.out.println(e.getMessage()); }
System.out.println(a.cents);
    }
}
```

## Expected output and dry run

```text
Insufficient funds
7500
```

Read the statements in execution order: setup creates the input/state, the operation either completes or transfers control to the nearest compatible catch, and execution then continues after that handler. In try-with-resources, closing happens before the enclosing catch; in try-finally, finally runs before returning or propagating.

## Code explanation and edge cases

Test exact-balance withdrawal and zero/negative amounts. Concurrent production withdrawals require transactional synchronization.

Exception creation records a stack trace: its cost depends on call-stack depth. Ordinary validation shown here is constant work; loops process their tokens or records linearly. File readers/copying are linear in bytes read and use a bounded buffer (word counting additionally uses memory proportional to one line). Collections use expected constant-time map/set access; their storage grows with inserted records. JDBC cost depends on the database plan and returned rows, not just Java statement count.

## Independent practice

Predict the output before running. Change the boundary input described above, explain which handler runs, and implement the exercise again without copying. For stateful examples assert that failed operations leave existing state unchanged.

Resource semantics: [Oracle Java exception tutorial](https://docs.oracle.com/javase/tutorial/essential/exceptions/tryResourceClose.html). This is an original exercise answer authored at the owner's request; it is not recovered source-widget text.
