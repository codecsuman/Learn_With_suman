---
{
  "schemaVersion": 1,
  "id": "java-core-java-advanced-java-fundamentals-17-jvm-architecture",
  "slug": "17-jvm-architecture",
  "title": "12.17 JVM Architecture",
  "order": 38,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Advanced Java"
  ],
  "role": "lesson",
  "topicGroup": "Advanced Java Fundamentals",
  "difficulty": "intermediate"
}
---
## 12.17 JVM Architecture

### What is JVM?

JVM stands for **Java Virtual Machine**.

It provides the runtime environment that executes Java bytecode.

### Complete JVM architecture

```mermaid
flowchart TD
    A["Java source code"] --> B["Java compiler javac"]
    B --> C["Bytecode .class"]
    C --> D["Class loader subsystem"]

    D --> E["Runtime data areas"]

    E --> F["Heap"]
    E --> G["Method area"]
    E --> H["JVM stacks"]
    E --> I["PC registers"]
    E --> J["Native method stacks"]

    E --> K["Execution engine"]

    K --> L["Interpreter"]
    K --> M["JIT compiler"]
    K --> N["Garbage collector"]

    K --> O["Java Native Interface"]
    O --> P["Native libraries"]
```

### 1. Class Loader Subsystem

Responsible for

- Loading
- Linking
- Initialization

### 2. Runtime Data Areas

#### A. Method Area

Stores per-class information such as

- Class metadata
- Runtime constant pool
- Method information
- Field information

HotSpot JVM implementations use native memory called Metaspace for much of the class metadata.

#### B. Heap

Stores objects and arrays.

Shared across threads.

#### C. JVM Stack

Each thread maintains a separate JVM stack.

Contains stack frames for executing methods.

#### D. PC Register

The Program Counter register tracks the current JVM instruction for a thread executing a non-native method.

Each thread has its own PC register.

#### E. Native Method Stack

Supports native method execution, depending on the JVM implementation.

### 3. Execution Engine

The execution engine executes Java bytecode.

#### Interpreter

Executes bytecode instructions directly.

#### JIT Compiler

JIT stands for Just-In-Time Compiler.

The JIT compiler converts frequently executed bytecode into optimized native machine code to improve performance.

#### Garbage Collector

Reclaims memory from unreachable objects.

### 4. JNI

JNI stands for Java Native Interface.

It allows Java code to communicate with native code written in languages such as C and C++.

### 5. Native Method Libraries

Native libraries contain platform-specific implementations required by native methods.
