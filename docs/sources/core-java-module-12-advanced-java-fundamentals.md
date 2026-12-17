# Module 12: Advanced Java Fundamentals

# 12.1 Wrapper Classes

## What is a Wrapper Class?

A wrapper class represents a primitive data type as an object.

Java collections and generics work with reference types, which is one of the main reasons wrapper classes are necessary.

## Primitive and wrapper mapping

| Primitive type | Wrapper class |
|---|---|
| byte | Byte |
| short | Short |
| int | Integer |
| long | Long |
| float | Float |
| double | Double |
| char | Character |
| boolean | Boolean |

## Example

```java
int number = 100;

Integer object = Integer.valueOf(number);

System.out.println(object);
```

## Why wrapper classes are required

```java
// ArrayList<int> numbers; // Invalid

ArrayList<Integer> numbers = new ArrayList<>();

numbers.add(10);
numbers.add(20);
```

## Important methods

```java
Integer.parseInt("123");

Integer.valueOf("123");

Double.parseDouble("12.5");

Boolean.parseBoolean("true");

Character.isDigit('5');

Character.isLetter('A');

Integer.toBinaryString(10);

Integer.max(10, 20);
```

## parseInt vs valueOf

| `Integer.parseInt()` | `Integer.valueOf()` |
|---|---|
| Returns primitive `int` | Returns an `Integer` object |
| Converts text to integer | Produces a wrapper object |

---

# 12.2 Autoboxing and Unboxing

## Autoboxing

Automatic conversion of a primitive value into its corresponding wrapper object.

```java
int number = 10;

Integer object = number;
```

Equivalent conversion

```java
Integer object = Integer.valueOf(number);
```

## Unboxing

Automatic conversion of a wrapper object into its corresponding primitive value.

```java
Integer object = 20;

int number = object;
```

Equivalent conversion

```java
int number = object.intValue();
```

## Example

```java
List<Integer> numbers = new ArrayList<>();

numbers.add(10); // Autoboxing

int value = numbers.get(0); // Unboxing
```

## Important interview question

```java
Integer a = 100;
Integer b = 100;

Integer c = 200;
Integer d = 200;

System.out.println(a == b);

System.out.println(c == d);

System.out.println(c.equals(d));
```

**Typical output**

```text
true
false
true
```

Java guarantees caching for these constant integer boxing values between `-128` and `127`. Implementations may cache additional values.

Use `equals()` to compare wrapper values.

## Null unboxing problem

```java
Integer number = null;

int value = number;
```

This throws `NullPointerException`.

---

# 12.3 Packages

## What is a Package?

A package groups related classes, interfaces and other Java types under a namespace.

## Benefits

- Organizes code
- Prevents naming conflicts
- Supports access control
- Improves maintainability
- Encourages modular structure

## Types of packages

### Built-in packages

| Package | Purpose |
|---|---|
| java.lang | Core Java classes |
| java.util | Collections and utilities |
| java.io | Input and output |
| java.nio | Buffers, channels and file operations |
| java.time | Date and time |
| java.net | Networking |
| java.sql | Database connectivity |
| java.util.concurrent | Concurrency utilities |

### User-defined packages

**File structure**

```text
src/
└── com/
    └── example/
        ├── model/
        │   └── Student.java
        └── Main.java
```

**Student.java**

```java
package com.example.model;

public class Student {

    public void display() {
        System.out.println("Student details");
    }
}
```

**Main.java**

```java
package com.example;

import com.example.model.Student;

public class Main {

    public static void main(String[] args) {

        Student student = new Student();

        student.display();
    }
}
```

## Compile and execute

```bash
javac -d out src/com/example/model/Student.java src/com/example/Main.java
```

```bash
java -cp out com.example.Main
```

---

# 12.4 Inner and Nested Classes

## What is a Nested Class?

A class declared inside another class is called a nested class.

## Types

1. Static nested class
2. Member inner class
3. Local class
4. Anonymous class

## A. Static nested class

```java
class Outer {

    static class Nested {

        void display() {
            System.out.println("Static nested class");
        }
    }
}

public class Main {

    public static void main(String[] args) {

        Outer.Nested object = new Outer.Nested();

        object.display();
    }
}
```

A static nested class does not require an enclosing instance.

## B. Member inner class

```java
class Outer {

    private int number = 100;

    class Inner {

        void display() {
            System.out.println(number);
        }
    }
}

public class Main {

    public static void main(String[] args) {

        Outer outer = new Outer();

        Outer.Inner inner = outer.new Inner();

        inner.display();
    }
}
```

**Output**

```text
100
```

The inner class can directly access members of its enclosing instance.

## C. Local class

```java
class Outer {

    void display() {

        class Local {

            void show() {
                System.out.println("Local class");
            }
        }

        Local object = new Local();

        object.show();
    }
}
```

A local class is declared inside a block, such as a method body.

---

# 12.5 Anonymous Classes

An anonymous class is an unnamed class declared and instantiated in a single expression.

## Example

```java
interface Greeting {

    void sayHello();
}

public class Main {

    public static void main(String[] args) {

        Greeting greeting = new Greeting() {

            @Override
            public void sayHello() {
                System.out.println("Hello Java");
            }
        };

        greeting.sayHello();
    }
}
```

## Anonymous class vs Lambda

| Anonymous class | Lambda |
|---|---|
| More verbose | Concise |
| Can extend a class | Requires a functional interface |
| Can implement multiple abstract methods | Implements one functional method |
| Has its own `this` | Uses enclosing `this` |
| Can declare instance fields | Cannot declare instance fields of its own |

---

# 12.6 Enum

## What is an Enum?

An enum represents a fixed set of named constants.

## Example

```java
enum Day {

    MONDAY,
    TUESDAY,
    WEDNESDAY,
    THURSDAY,
    FRIDAY,
    SATURDAY,
    SUNDAY
}
```

## Usage

```java
Day today = Day.MONDAY;

System.out.println(today);
```

## Enum with fields and constructor

```java
enum OrderStatus {

    CREATED(1),
    PROCESSING(2),
    SHIPPED(3),
    DELIVERED(4);

    private final int code;

    OrderStatus(int code) {
        this.code = code;
    }

    public int getCode() {
        return code;
    }
}

public class Main {

    public static void main(String[] args) {

        OrderStatus status = OrderStatus.SHIPPED;

        System.out.println(status);
        System.out.println(status.getCode());
    }
}
```

**Output**

```text
SHIPPED
3
```

## Important enum methods

```java
OrderStatus.values();

OrderStatus.valueOf("CREATED");

OrderStatus.CREATED.name();

OrderStatus.CREATED.ordinal();
```

Avoid using `ordinal()` as a permanent database identifier because changing the declaration order changes the ordinal value.

## Real-world example

For a CRM application, an enum could represent work order statuses.

```java
enum WorkOrderStatus {

    CREATED,
    ALLOCATED,
    ON_HOLD,
    COMPLETED,
    INVOICED,
    CLOSED
}
```

---

# 12.7 Annotations

## What is an Annotation?

An annotation provides metadata about Java code.

Compilers, frameworks and runtime tools can use this metadata.

## Built-in annotations

| Annotation | Purpose |
|---|---|
| `@Override` | Verify method overriding |
| `@Deprecated` | Mark an API as deprecated |
| `@SuppressWarnings` | Suppress specified compiler warnings |
| `@FunctionalInterface` | Validate a functional interface |
| `@SafeVarargs` | Assert safe handling of generic varargs |

## Example

```java
class Parent {

    void display() {
        System.out.println("Parent");
    }
}

class Child extends Parent {

    @Override
    void display() {
        System.out.println("Child");
    }
}
```

## Custom annotation

```java
import java.lang.annotation.*;

@Retention(RetentionPolicy.RUNTIME)
@Target(ElementType.METHOD)
@interface Developer {

    String name();

    int version() default 1;
}
```

## Usage

```java
class Application {

    @Developer(name = "Suman", version = 2)
    public void execute() {
        System.out.println("Application running");
    }
}
```

## Retention policies

| Policy | Availability |
|---|---|
| SOURCE | Source code only |
| CLASS | Stored in class files |
| RUNTIME | Available through runtime reflection |

## Meta-annotations

- `@Target`
- `@Retention`
- `@Documented`
- `@Inherited`
- `@Repeatable`

Annotations are heavily used in Spring Boot, Hibernate and JUnit.

---

# 12.8 Reflection

## What is Reflection?

Reflection allows Java programs to inspect classes, fields, constructors and methods at runtime.

Package

```java
import java.lang.reflect.*;
```

## Example

```java
import java.lang.reflect.Method;

class Student {

    public void display() {
        System.out.println("Student details");
    }

    public void study() {
        System.out.println("Student studying");
    }
}

public class Main {

    public static void main(String[] args) {

        Class<Student> type = Student.class;

        System.out.println(type.getName());

        Method[] methods = type.getDeclaredMethods();

        for (Method method : methods) {
            System.out.println(method.getName());
        }
    }
}
```

**Possible output**

```text
Student
display
study
```

The reflection API does not guarantee this method order.

## Invoke a method dynamically

```java
Student student = new Student();

Method method = Student.class.getMethod("display");

method.invoke(student);
```

The enclosing method must handle or declare the relevant reflection exceptions.

## Important methods

| Method | Purpose |
|---|---|
| `getName()` | Get class name |
| `getDeclaredMethods()` | Get declared methods |
| `getDeclaredFields()` | Get declared fields |
| `getConstructors()` | Get public constructors |
| `getSuperclass()` | Get parent class |
| `getInterfaces()` | Get implemented interfaces |
| `getAnnotation()` | Read an annotation |
| `invoke()` | Execute a method dynamically |

## Real-world uses

- Dependency injection
- ORM frameworks
- Testing frameworks
- Object mapping
- Runtime configuration

Reflection can introduce runtime errors, access restrictions and performance overhead.

---

# 12.9 File Handling

Java provides APIs to create, read, update and delete files.

## Create a file

```java
import java.io.File;
import java.io.IOException;

public class Main {

    public static void main(String[] args)
            throws IOException {

        File file = new File("student.txt");

        if (file.createNewFile()) {
            System.out.println("File created");
        } else {
            System.out.println("File already exists");
        }
    }
}
```

## Write to a file

```java
import java.io.FileWriter;
import java.io.IOException;
import java.nio.charset.StandardCharsets;

public class Main {

    public static void main(String[] args)
            throws IOException {

        try (FileWriter writer = new FileWriter(
                "student.txt", StandardCharsets.UTF_8)) {

            writer.write("Name: Suman\n");
            writer.write("Course: Java\n");
        }

        System.out.println("Data written");
    }
}
```

## Read from a file

```java
import java.io.*;
import java.nio.charset.StandardCharsets;

public class Main {

    public static void main(String[] args)
            throws IOException {

        try (BufferedReader reader =
                 new BufferedReader(
                     new FileReader(
                         "student.txt",
                         StandardCharsets.UTF_8
                     )
                 )) {

            String line;

            while ((line = reader.readLine()) != null) {

                System.out.println(line);
            }
        }
    }
}
```

## File methods

| Method | Purpose |
|---|---|
| `createNewFile()` | Create file |
| `exists()` | Check existence |
| `getName()` | Get filename |
| `getAbsolutePath()` | Get absolute path |
| `length()` | Get file size in bytes |
| `mkdir()` | Create directory |
| `mkdirs()` | Create directory hierarchy |
| `delete()` | Delete a file or empty directory |

---

# 12.10 Java I/O and NIO

## Java I/O

Java I/O provides stream-based input and output operations.

### Byte streams

Used for binary data.

- FileInputStream
- FileOutputStream
- BufferedInputStream
- BufferedOutputStream

### Character streams

Used for text data.

- FileReader
- FileWriter
- BufferedReader
- BufferedWriter

## Java NIO

NIO provides buffers, channels, selectors and modern filesystem APIs.

```java
import java.nio.file.*;
```

## Write using NIO

```java
Path path = Path.of("student.txt");

Files.writeString(path, "Learning Java");
```

## Read using NIO

```java
String content = Files.readString(path);

System.out.println(content);
```

## Append content

```java
Files.writeString(
    path,
    "\nLearning DSA",
    StandardOpenOption.APPEND
);
```

## Copy a file

```java
Files.copy(
    Path.of("student.txt"),
    Path.of("backup.txt"),
    StandardCopyOption.REPLACE_EXISTING
);
```

These filesystem operations require appropriate `IOException` handling.

## I/O vs NIO

| Java I/O | Java NIO |
|---|---|
| Stream-oriented | Buffer and channel-oriented APIs |
| Primarily blocking | Supports blocking and non-blocking operations |
| InputStream and OutputStream | Channels and Buffers |
| File and Reader/Writer | Path and Files |
| Traditional file processing | Modern file and network processing |

Regular `Files.readString()` and `Files.writeString()` operations are still blocking.

---

# 12.11 Serialization and Deserialization

## Serialization

Serialization converts an object's supported state into a byte stream.

## Deserialization

Deserialization reconstructs an object from a byte stream.

## Serializable class

```java
import java.io.Serializable;

class Student implements Serializable {

    private static final long serialVersionUID = 1L;

    int id;
    String name;

    transient String temporaryNote;

    Student(int id, String name, String temporaryNote) {

        this.id = id;
        this.name = name;
        this.temporaryNote = temporaryNote;
    }
}
```

## Serialization example

```java
Student student = new Student(
    101, "Suman", "Temporary data"
);

try (ObjectOutputStream output =
         new ObjectOutputStream(
             new FileOutputStream("student.ser")
         )) {

    output.writeObject(student);
}
```

## Deserialization example

For a trusted file created by the application itself

```java
try (ObjectInputStream input =
         new ObjectInputStream(
             new FileInputStream("student.ser")
         )) {

    Student student = (Student) input.readObject();

    System.out.println(student.id);
    System.out.println(student.name);
    System.out.println(student.temporaryNote);
}
```

**Output**

```text
101
Suman
null
```

These examples require `java.io.*` imports and appropriate exception handling.

## Important keywords

### transient

Prevents a field from participating in default Java serialization.

```java
transient String temporaryNote;
```

### serialVersionUID

A version identifier used to check serialization compatibility.

```java
private static final long serialVersionUID = 1L;
```

## Important interview points

- Static fields are not part of the serialized instance state.
- Transient fields are skipped during default serialization.
- `Serializable` is a marker interface.
- Object references are serialized recursively when supported.
- Never deserialize untrusted native Java serialized data. Prefer structured formats with explicit validation for external input.

---

# 12.12 Immutable Classes

## What is an Immutable Class?

An immutable class creates objects whose observable state cannot change after construction.

Examples include

- String
- Integer
- LocalDate
- BigInteger

## Rules for creating an immutable class

1. Prevent uncontrolled inheritance.
2. Declare fields private and final.
3. Initialize all fields through the constructor.
4. Avoid setter methods.
5. Make defensive copies of mutable inputs.
6. Avoid exposing mutable internal state.

## Example

```java
import java.util.List;

final class Student {

    private final int id;

    private final String name;

    private final List<String> subjects;

    public Student(
        int id,
        String name,
        List<String> subjects
    ) {

        this.id = id;
        this.name = name;

        // Defensive copy
        this.subjects = List.copyOf(subjects);
    }

    public int getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public List<String> getSubjects() {
        return subjects;
    }
}
```

## Why use `List.copyOf()`?

Suppose we directly assign the original list.

```java
this.subjects = subjects;
```

External code could modify that list and change the student's state.

`List.copyOf()` creates an unmodifiable snapshot. In this example, the elements are immutable strings, so this is sufficient.

## Benefits

- Easier thread safety
- Predictable behavior
- Suitable for HashMap keys
- Easier debugging
- Reduced accidental changes

---

# 12.13 Shallow Copy and Deep Copy

## Shallow Copy

A shallow copy creates a new outer object while sharing references to nested objects.

## Deep Copy

A deep copy creates independent copies of the relevant mutable nested objects.

## Example

```java
class Address {

    String city;

    Address(String city) {
        this.city = city;
    }
}

class Student {

    String name;
    Address address;

    Student(String name, Address address) {

        this.name = name;
        this.address = address;
    }
}
```

## Shallow copy

```java
Student original = new Student(
    "Suman", new Address("Kolkata")
);

Student copy = new Student(
    original.name,
    original.address
);

copy.address.city = "Delhi";

System.out.println(original.address.city);
```

**Output**

```text
Delhi
```

Both objects refer to the same `Address`.

```mermaid
flowchart TD
    A[Original Student] --> C[Shared Address]
    B[Copied Student] --> C
```

## Deep copy

```java
Student original = new Student(
    "Suman", new Address("Kolkata")
);

Student copy = new Student(
    original.name,
    new Address(original.address.city)
);

copy.address.city = "Delhi";

System.out.println(original.address.city);

System.out.println(copy.address.city);
```

**Output**

```text
Kolkata
Delhi
```

```mermaid
flowchart TD
    A[Original Student] --> B[Address Kolkata]
    C[Copied Student] --> D[Address Delhi]
```

## Comparison

| Shallow copy | Deep copy |
|---|---|
| Shares nested references | Copies mutable nested objects |
| Generally faster | Generally more expensive |
| Uses less additional memory | Uses more additional memory |
| Nested changes may affect original | Independent nested changes |

---

# 12.14 Garbage Collection

## What is Garbage Collection?

Garbage collection is the JVM's automatic process for reclaiming memory occupied by unreachable objects.

## Example

```java
class Student {}

public class Main {

    public static void main(String[] args) {

        Student student = new Student();

        student = null;
    }
}
```

If no other reachable reference exists, the object becomes eligible for garbage collection.

## Ways objects become eligible for GC

### 1. Removing a reference

```java
Student student = new Student();

student = null;
```

### 2. Reassigning a reference

```java
Student student = new Student();

student = new Student();
```

The original object may become unreachable.

### 3. Losing the last reachable reference

```java
void createStudent() {

    Student student = new Student();
}
```

The object may become unreachable when the reference is no longer needed.

## General garbage collection concepts

### Mark

Identify reachable objects starting from GC roots.

### Sweep

Reclaim memory belonging to unreachable objects.

### Compact

Move surviving objects when required to reduce fragmentation.

Different garbage collectors use different combinations of these techniques.

## Common garbage collectors

| Garbage collector | General purpose |
|---|---|
| Serial GC | Small workloads and simple environments |
| Parallel GC | High throughput |
| G1 GC | Balance throughput and pause-time goals |
| ZGC | Low pause times |
| Shenandoah | Low pause times in supporting JDK distributions |

## Can we force Garbage Collection?

```java
System.gc();
```

This requests garbage collection. The JVM decides whether and when to perform it.

## Can Java have memory leaks?

Yes.

A Java application can retain references to objects it no longer needs, preventing their memory from being reclaimed.

Example

```java
static List<Object> cache = new ArrayList<>();

void addData() {
    cache.add(new Object());
}
```

If the cache grows indefinitely, memory usage continues increasing.

---

# 12.15 Stack and Heap Memory

## Stack Memory

Each Java thread has its own JVM stack used for method execution.

A stack frame contains information such as

- Local variables
- Method parameters
- Operand stack
- Method return information
- Object references held in local variables

## Heap Memory

The heap is a shared runtime memory area used for objects and arrays in the JVM's conceptual execution model.

## Example

```java
class Student {

    int id;
    String name;
}

public class Main {

    public static void main(String[] args) {

        int number = 10;

        Student student = new Student();

        student.id = 101;

        student.name = "Suman";
    }
}
```

## Conceptual memory representation

```mermaid
flowchart TD
    A["Main thread stack"] --> B["main method frame"]
    B --> C["number = 10"]
    B --> D["student reference"]
    D --> E["Student object in heap"]
    E --> F["id = 101"]
    E --> G["name reference"]
    G --> H["String object Suman"]
```

The JVM can optimize physical memory allocation internally.

## Stack vs Heap

| Feature | Stack | Heap |
|---|---|---|
| Ownership | Per thread | Shared across threads |
| Stores | Method frames and local values | Objects and arrays |
| Management | Method execution | Garbage collection |
| Lifetime | Generally linked to method execution | Linked to reachability |
| Common error | StackOverflowError | OutOfMemoryError |

## StackOverflowError

```java
public static void recursive() {
    recursive();
}
```

Calling this method repeatedly creates new method frames without reaching a base case, eventually exhausting the stack.

## OutOfMemoryError

This can occur when the JVM cannot allocate required memory, including when the heap is exhausted by retained objects.

---

# 12.16 Class Loading

## What is Class Loading?

Class loading is the process through which the JVM obtains a class definition and creates its runtime representation.

## Class loading lifecycle

```mermaid
flowchart TD
    A["Java source file"] --> B["Java compiler"]
    B --> C["Class bytecode"]
    C --> D["Loading"]
    D --> E["Linking"]
    E --> F["Verification"]
    F --> G["Preparation"]
    G --> H["Resolution"]
    H --> I["Initialization"]
    I --> J["Execution"]
```

Resolution may also occur lazily when symbolic references are used.

## Phase 1 — Loading

The class loader locates the class definition and makes it available to the JVM.

## Phase 2 — Linking

### Verification

Checks the validity and safety of the bytecode structure.

### Preparation

Allocates storage for static fields and assigns default values as part of preparation.

### Resolution

Converts symbolic references into runtime references.

## Phase 3 — Initialization

Executes class initialization logic, including static initialization blocks and applicable static field initializers.

## Example

```java
class Student {

    static int number = 10;

    static {
        System.out.println("Static block executed");
    }

    Student() {
        System.out.println("Constructor executed");
    }
}

public class Main {

    public static void main(String[] args) {

        Student first = new Student();

        Student second = new Student();
    }
}
```

**Output**

```text
Static block executed
Constructor executed
Constructor executed
```

The static initialization block runs once for this loaded class, while the constructor executes for each object.

## Types of class loaders

| Class loader | Responsibility |
|---|---|
| Bootstrap Class Loader | Loads core classes |
| Platform Class Loader | Loads platform classes |
| Application Class Loader | Loads application classes |
| Custom Class Loader | Supports application-specific loading |

## Parent delegation model

```mermaid
flowchart TD
    A["Application class loader"] -->|Delegates| B["Platform class loader"]
    B -->|Delegates| C["Bootstrap class loader"]
    C -->|If unavailable| D["Platform attempts loading"]
    D -->|If unavailable| E["Application attempts loading"]
```

This illustrates the common parent-first delegation approach.

---

# 12.17 JVM Architecture

## What is JVM?

JVM stands for **Java Virtual Machine**.

It provides the runtime environment that executes Java bytecode.

## Complete JVM architecture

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

## 1. Class Loader Subsystem

Responsible for

- Loading
- Linking
- Initialization

## 2. Runtime Data Areas

### A. Method Area

Stores per-class information such as

- Class metadata
- Runtime constant pool
- Method information
- Field information

HotSpot JVM implementations use native memory called Metaspace for much of the class metadata.

### B. Heap

Stores objects and arrays.

Shared across threads.

### C. JVM Stack

Each thread maintains a separate JVM stack.

Contains stack frames for executing methods.

### D. PC Register

The Program Counter register tracks the current JVM instruction for a thread executing a non-native method.

Each thread has its own PC register.

### E. Native Method Stack

Supports native method execution, depending on the JVM implementation.

## 3. Execution Engine

The execution engine executes Java bytecode.

### Interpreter

Executes bytecode instructions directly.

### JIT Compiler

JIT stands for Just-In-Time Compiler.

The JIT compiler converts frequently executed bytecode into optimized native machine code to improve performance.

### Garbage Collector

Reclaims memory from unreachable objects.

## 4. JNI

JNI stands for Java Native Interface.

It allows Java code to communicate with native code written in languages such as C and C++.

## 5. Native Method Libraries

Native libraries contain platform-specific implementations required by native methods.

---

# Module 12 — Practice Programming Questions

| No. | Problem | Difficulty |
|---|---|---|
| 1 | Convert primitives into wrapper objects | Easy |
| 2 | Demonstrate autoboxing and unboxing | Easy |
| 3 | Compare Integer objects using `==` and `equals()` | Easy |
| 4 | Create a custom package | Easy |
| 5 | Implement a static nested class | Easy |
| 6 | Implement a member inner class | Easy |
| 7 | Implement an anonymous class | Easy |
| 8 | Create an order status enum | Easy |
| 9 | Create a custom annotation | Medium |
| 10 | Read an annotation using reflection | Medium |
| 11 | Retrieve class methods dynamically | Medium |
| 12 | Create and read a text file | Easy |
| 13 | Count words in a file | Medium |
| 14 | Copy one file into another | Easy |
| 15 | Serialize and deserialize a trusted student object | Medium |
| 16 | Create an immutable Employee class | Medium |
| 17 | Implement shallow and deep copies | Medium |
| 18 | Demonstrate static initialization order | Medium |
| 19 | Identify a memory leak in a sample program | Medium |
| 20 | Investigate stack usage in recursion | Medium |
