---
{
  "schemaVersion": 1,
  "id": "java-core-java-java-fundamentals-compilation-and-execution",
  "slug": "compilation-and-execution",
  "title": "Java compilation and execution process",
  "order": 3,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Fundamentals"
  ],
  "role": "lesson",
  "topicGroup": "Java Fundamentals",
  "difficulty": "beginner"
}
---
## 3. Java Compilation and Execution Process

### 3.1 Java Execution Flow

```mermaid
flowchart TD
    A[Main.java] --> B[Java Compiler javac]
    B --> C[Main.class Bytecode]
    C --> D[Class Loader]
    D --> E[Bytecode Verification]
    E --> F[JVM Execution Engine]
    F --> G[Interpreter or JIT]
    G --> H[Program Output]
```

### 3.2 Step 1 — Write Source Code

Create a file named `Main.java`.

```java
public class Main {

    public static void main(String[] args) {

        int a = 10;
        int b = 20;

        System.out.println(a + b);
    }
}
```

### 3.3 Step 2 — Compile the Program

Open the terminal in the directory containing the file.

```bash
javac Main.java
```

The Java compiler generates:

```text
Main.class
```

This file contains Java bytecode.

### 3.4 Step 3 — Execute the Program

```bash
java Main
```

Output

```text
30
```

### 3.5 Step 4 — Inspect Bytecode

```bash
javap -c Main
```

This command displays disassembled bytecode instructions.

### 3.6 Important Java Commands

| Command | Purpose |
|---|---|
| `java -version` | Check Java runtime version |
| `javac -version` | Check compiler version |
| `javac Main.java` | Compile source code |
| `java Main` | Execute compiled class |
| `java Main.java` | Launch a source file directly on supported Java versions |
| `javap -c Main` | Inspect bytecode |
| `jshell` | Start interactive Java shell |

### 3.7 Types of Programming Errors

#### Compile-time Error

An error detected during compilation.

```java
int a = 10
System.out.println(a);
```

The semicolon is missing.

#### Runtime Error

An error that occurs during execution.

```java
int a = 10;
int b = 0;

System.out.println(a / b);
```

Output

```text
java.lang.ArithmeticException: / by zero
```

#### Logical Error

The program executes successfully but produces an incorrect result.

```java
int a = 10;
int b = 20;

// Intended to calculate the sum
System.out.println(a - b);
```

Output

```text
-10
```

Expected output

```text
30
```

#### Comparison

| Error | Compilation | Execution | Result |
|---|---|---|---|
| Compile-time | Fails | Cannot start with that build | Compiler error |
| Runtime | Successful | May terminate unexpectedly | Runtime exception or failure |
| Logical | Successful | Successful | Incorrect result |
