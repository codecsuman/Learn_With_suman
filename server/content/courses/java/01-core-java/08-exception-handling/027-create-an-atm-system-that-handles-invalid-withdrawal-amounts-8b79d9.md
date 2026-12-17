---
{
  "schemaVersion": 1,
  "id": "java-core-java-exception-handling-create-an-atm-system-that-handles-invalid-wit-8b79d954e8",
  "slug": "create-an-atm-system-that-handles-invalid-withdrawal-amounts",
  "title": "Create an ATM system that handles invalid withdrawal amounts.",
  "order": 27,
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

Model the ATM denomination rule separately from the account balance. Here each withdrawal must be a positive multiple of 100 currency units.

## Complete Java solution

Save as `Main.java`; run `javac Main.java` and `java Main` with Java 17 or later. Inputs are fixed examples so the output is reproducible.

```java
import java.util.*;
import java.io.*;
import java.nio.file.*;
import java.nio.charset.StandardCharsets;
import java.sql.*;

public class Main {
static class InvalidWithdrawalException extends Exception {
    InvalidWithdrawalException(String message) { super(message); }
}
static long withdraw(long balance, long amount) throws InvalidWithdrawalException {
    if (amount <= 0 || amount % 100 != 0) throw new InvalidWithdrawalException("Use positive multiples of 100");
    if (amount > balance) throw new InvalidWithdrawalException("Insufficient balance");
    return balance - amount;
}
    public static void main(String[] args) throws Exception {
try { withdraw(1000, 150); } catch (InvalidWithdrawalException e) { System.out.println(e.getMessage()); }
System.out.println(withdraw(1000, 300));
    }
}
```

## Expected output and dry run

```text
Use positive multiples of 100
700
```

Read the statements in execution order: setup creates the input/state, the operation either completes or transfers control to the nearest compatible catch, and execution then continues after that handler. In try-with-resources, closing happens before the enclosing catch; in try-finally, finally runs before returning or propagating.

## Code explanation and edge cases

A real ATM also tracks available banknotes and atomically coordinates cash dispensing with account updates.

Exception creation records a stack trace: its cost depends on call-stack depth. Ordinary validation shown here is constant work; loops process their tokens or records linearly. File readers/copying are linear in bytes read and use a bounded buffer (word counting additionally uses memory proportional to one line). Collections use expected constant-time map/set access; their storage grows with inserted records. JDBC cost depends on the database plan and returned rows, not just Java statement count.

## Independent practice

Predict the output before running. Change the boundary input described above, explain which handler runs, and implement the exercise again without copying. For stateful examples assert that failed operations leave existing state unchanged.

Resource semantics: [Oracle Java exception tutorial](https://docs.oracle.com/javase/tutorial/essential/exceptions/tryResourceClose.html). This is an original exercise answer authored at the owner's request; it is not recovered source-widget text.
