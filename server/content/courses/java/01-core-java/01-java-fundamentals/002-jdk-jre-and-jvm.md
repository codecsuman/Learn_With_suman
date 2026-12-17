---
{
  "schemaVersion": 1,
  "id": "java-core-java-java-fundamentals-jdk-jre-and-jvm",
  "slug": "jdk-jre-and-jvm",
  "title": "JDK, JRE and JVM",
  "order": 2,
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
## 2. JDK, JRE and JVM

This is one of the most important topics for Java technical interviews.

### 2.1 What is JVM?

**JVM — Java Virtual Machine**

The JVM is responsible for executing Java bytecode.

#### Responsibilities

- Loading Java classes
- Verifying bytecode
- Executing bytecode
- Managing runtime memory
- Performing garbage collection
- Supporting exception handling
- Optimising execution

### 2.2 What is JRE?

**JRE — Java Runtime Environment**

The JRE provides the runtime environment required to execute Java applications.

It contains the JVM, runtime libraries and supporting resources.

```text
JRE = JVM + Runtime Libraries + Supporting Resources
```

Modern JDK distributions typically include the runtime components directly. A separately installed JRE is often unnecessary.

### 2.3 What is JDK?

**JDK — Java Development Kit**

The JDK provides the tools required to develop, compile, debug and execute Java applications.

```text
JDK = Java Runtime Components + Development Tools
```

#### Important JDK Tools

| Tool | Purpose |
|---|---|
| javac | Compiles Java source code |
| java | Launches Java applications |
| javadoc | Generates documentation |
| jar | Creates and manages archive files |
| jdb | Debugs Java applications |
| javap | Inspects compiled class files |
| jshell | Executes Java statements interactively |
| jconsole | Monitors Java applications |
| jlink | Creates custom runtime images |
| jdeps | Analyses dependencies |

### 2.4 Relationship Between JDK, JRE and JVM

```mermaid
flowchart TD
    A[JDK] --> B[Development Tools]
    A --> C[Runtime Environment]
    B --> D[javac, jar, javadoc]
    C --> E[JVM]
    C --> F[Runtime Libraries]
    E --> G[Bytecode Execution]
```

### 2.5 Difference Between JDK, JRE and JVM

| Feature | JDK | JRE | JVM |
|---|---|---|---|
| Full form | Java Development Kit | Java Runtime Environment | Java Virtual Machine |
| Develop applications | Yes | No | No |
| Compile source code | Yes | No | No |
| Run applications | Yes | Yes | Executes bytecode |
| Contains compiler | Yes | No | No |
| Contains JVM | Yes | Yes | Itself |
| Platform-specific implementation | Yes | Yes | Yes |
| Main purpose | Development | Runtime support | Execution |

### 2.6 JVM Architecture

```mermaid
flowchart TD
    A[Class File] --> B[Class Loader Subsystem]
    B --> C[Runtime Data Areas]
    C --> D[Execution Engine]
    D --> E[Interpreter]
    D --> F[JIT Compiler]
    D --> G[Garbage Collector]
    D --> H[Native Interface]
    H --> I[Native Libraries]
```

#### Class Loader Subsystem

Responsible for loading classes into the JVM.

The main stages are:

1. Loading
2. Linking
3. Initialization

Linking includes verification, preparation and resolution. Resolution can happen lazily.

#### Runtime Data Areas

| Memory area | Purpose |
|---|---|
| Heap | Stores objects and arrays |
| JVM Stack | Stores method frames and local variables |
| Method Area | Stores class-level information and method data |
| PC Register | Tracks the current execution position of a thread |
| Native Method Stack | Supports native method execution |

#### Execution Engine

##### Interpreter

Executes bytecode instructions directly.

##### JIT Compiler

JIT stands for Just-In-Time Compiler.

It converts frequently executed bytecode into native machine code to improve performance.

##### Garbage Collector

Automatically reclaims memory occupied by unreachable objects.

### 2.7 Important Interview Question

#### Why is Java platform-independent while JVM is platform-dependent?

Java source code is compiled into bytecode.

The same compatible bytecode can be executed on Windows, Linux or macOS.

Each operating system requires a compatible JVM implementation to execute that bytecode using platform-specific mechanisms.

Therefore, Java bytecode is platform-independent, while JVM implementations are platform-dependent.
