---
{
  "schemaVersion": 1,
  "id": "java-core-java-advanced-java-fundamentals-jvm-architectur-69b40b4fe6",
  "slug": "jvm-architectur",
  "title": "JVM architectur",
  "order": 17,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 4581,
  "sourceEndLine": 4646,
  "sourceHeading": "JVM Architecture"
}
---
### 12.17 JVM Architecture

Extremely important for Java interviews
JVM stands for Java Virtual Machine.

It is responsible for executing Java bytecode and managing runtime execution.
Java source code (.java)
↓ javac compiler
Bytecode (.class)
↓
Java Virtual Machine
Class Loader Subsystem
Loading · Linking · Initialization
↓
Runtime Data Areas
Method Area
Heap
JVM Stacks
PC Registers
Native Method Stacks
↓
Execution Engine
Interpreter
JIT Compiler
Garbage Collector
JNI &amp; Native Libraries
↓
Operating system and hardware

### 1. Class loader subsystem

Loads, links and initializes Java class definitions.

### 2. Runtime data areas


| Area | Purpose |
| --- | --- |
| Heap | Stores objects and arrays |
| Method Area | Logical area for class-level structures |
| JVM Stack | Stores frames for method invocations |
| PC Register | Tracks current JVM instruction for a thread |
| Native Method Stack | Supports native method execution |


### 3. Execution engine

Executes Java bytecode.
Interpreter
Executes bytecode instructions.
JIT compiler
Just-In-Time compilation converts frequently executed code into optimized native machine code in typical JVM implementations.
Garbage collector
Manages reclamation of unreachable heap objects.

### 4. JNI

Java Native Interface allows Java code to interact with native code written in languages such as C and C++.

### 5. Metaspace

In HotSpot JVM implementations, Metaspace stores much of the class metadata in native memory. It replaced PermGen in Java 8.

Metaspace is an implementation detail associated with the JVM&#x27;s logical method-area responsibilities.
JVM vs JRE vs JDK

| JVM | JRE | JDK |
| --- | --- | --- |
| Executes bytecode | Runtime environment | Development kit |
| Execution and memory management | JVM and runtime libraries | Runtime and development tools |
| JVM implementation is platform-specific | Supports running Java applications | Supports building and running Java applications |

Why is Java platform independent?
Java source code is compiled into bytecode.

Compatible JVM implementations on different platforms can execute that bytecode.
Main.java
    ↓
javac Main.java
    ↓
Main.class
    ↓
Compatible JVM on Windows / Linux / macOS
