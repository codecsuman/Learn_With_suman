# Complete Java + DSA + Placement Preparation Roadmap

# PART 3 — Java Technical Interview Preparation

The objective of this section is to prepare you for Java technical interviews, off-campus placements, coding assessments, technical MCQs and practical development interviews.

For every topic, focus on understanding the concept, internal working, practical applications, code examples and common interview follow-up questions.

---

# Module 1 — Frequently Asked Java Interview Questions

## 1. Why is Java platform-independent?

### Explanation

Java is platform-independent because Java source code is compiled into an intermediate representation called **bytecode**, which can execute on any operating system with a compatible JVM.

This concept is known as **WORA — Write Once, Run Anywhere**.

### How Java execution works

```mermaid
flowchart TD
    A["Java Source Code (.java)"] --> B["Java Compiler (javac)"]
    B --> C["Bytecode (.class)"]
    C --> D["Windows JVM"]
    C --> E["Linux JVM"]
    C --> F["macOS JVM"]
    D --> G["Windows Execution"]
    E --> H["Linux Execution"]
    F --> I["macOS Execution"]
```

### Example

```java
class Main {
    public static void main(String[] args) {
        System.out.println("Hello Java");
    }
}
```

Compilation command

```bash
javac Main.java
```

Execution command

```bash
java Main
```

### Interview answer

Java is platform-independent because its compiler generates bytecode. A compatible JVM translates or interprets that bytecode for the underlying operating system and hardware.

### Follow-up questions

- Is JVM platform-independent?
- What is bytecode?
- What is the JIT compiler?
- Can Java applications have platform-specific dependencies?

**Important:** The JVM implementation is platform-dependent. Java bytecode is portable across compatible JVMs.

---

## 2. Difference between JDK, JRE and JVM

### JVM — Java Virtual Machine

The JVM executes Java bytecode.

Responsibilities include:

- Class loading
- Bytecode verification
- Memory management
- Garbage collection
- Bytecode execution
- Just-in-time compilation

### JRE — Java Runtime Environment

The JRE provides the runtime components required to execute Java applications.

It conceptually includes:

- JVM
- Standard Java libraries
- Supporting runtime files

### JDK — Java Development Kit

The JDK provides the tools required to develop, compile, debug and execute Java applications.

It includes development tools such as:

- `javac`
- `java`
- `javadoc`
- `jar`
- `jdb`
- `jshell`

### Comparison

| Feature | JDK | JRE | JVM |
|---|---|---|---|
| Develop Java programs | Yes | No | No |
| Compile Java programs | Yes | No | No |
| Execute bytecode | Through JVM | Through JVM | Yes |
| Development tools | Yes | No | No |
| Standard runtime libraries | Yes | Yes | Requires runtime libraries |
| Main purpose | Development | Runtime environment | Execution |

Modern Java distributions commonly provide a JDK or a custom runtime image. A separate JRE installation is often unnecessary.

### Interview answer

The JDK provides development tools, the JRE provides the runtime environment, and the JVM executes Java bytecode.

---

## 3. Why is Java not completely object-oriented?

Java supports primitive data types that are separate from objects.

### Eight primitive data types

| Data type | Example | Wrapper class |
|---|---|---|
| byte | `10` | Byte |
| short | `100` | Short |
| int | `500` | Integer |
| long | `1000L` | Long |
| float | `10.5f` | Float |
| double | `15.25` | Double |
| char | `'A'` | Character |
| boolean | `true` | Boolean |

### Example

```java
int number = 10;

Integer value = 10;
```

Here:

- `number` holds a primitive value.
- `value` holds a reference to an Integer object.

### Interview answer

Java is commonly described as an object-oriented language that is not purely object-oriented because it supports primitive values alongside objects.

---

## 4. Why is the main method static?

The traditional Java entry point is:

```java
public static void main(String[] args) {
    System.out.println("Program Started");
}
```

### Understanding each keyword

| Keyword | Meaning |
|---|---|
| public | Makes the method publicly accessible |
| static | Allows invocation without creating an object |
| void | Returns no value |
| main | Entry-point method name |
| String[] args | Stores command-line arguments |

### Why static?

A static method belongs to the class. The Java launcher can invoke it directly without constructing an application object.

### Interview answer

The traditional main method is static so that the Java launcher can start program execution without creating an instance of the class.

**Modern Java update:** Java 25 also supports eligible instance main methods, including simplified entry points such as `void main()`. The traditional signature remains a widely useful interview and coding-platform convention. [docs.oracle.com](https://docs.oracle.com/javase/specs/jls/se25/html/jls-12.html)

---

## 5. Difference between abstraction and encapsulation

### Abstraction

Abstraction exposes essential operations while hiding implementation details.

### Real-life example

When you withdraw money from an ATM, you select an amount. The application handles account verification, balance checking and transaction processing internally.

### Java example

```java
abstract class Payment {

    abstract void pay(double amount);
}

class UpiPayment extends Payment {

    @Override
    void pay(double amount) {
        System.out.println("UPI payment of " + amount);
    }
}
```

### Encapsulation

Encapsulation groups data and related behaviour into a class and controls access to its internal state.

```java
class BankAccount {

    private double balance;

    public double getBalance() {
        return balance;
    }

    public void deposit(double amount) {

        if (amount > 0) {
            balance += amount;
        }
    }
}
```

### Comparison

| Abstraction | Encapsulation |
|---|---|
| Hides implementation complexity | Controls access to internal state |
| Focuses on available behaviour | Focuses on data integrity |
| Often uses interfaces and abstract classes | Often uses access modifiers |
| Example is payment processing | Example is protected account balance |

### Interview answer

Abstraction simplifies how an object is used, while encapsulation protects how its internal state is accessed and modified.

---

## 6. Difference between interface and abstract class

### Interface example

```java
interface Animal {

    void sound();
}

class Dog implements Animal {

    @Override
    public void sound() {
        System.out.println("Bark");
    }
}
```

### Abstract class example

```java
abstract class Vehicle {

    int speed;

    Vehicle(int speed) {
        this.speed = speed;
    }

    abstract void start();

    void displaySpeed() {
        System.out.println(speed);
    }
}
```

### Comparison

| Feature | Interface | Abstract class |
|---|---|---|
| Keyword | interface | abstract class |
| Usage | implements | extends |
| Constructor | No | Yes |
| Instance variables | No | Yes |
| Abstract methods | Yes | Yes |
| Implemented methods | Default, static and private methods | Yes |
| Multiple inheritance of type | Yes | Single class inheritance |
| Fields | Public static final | Various modifiers |
| Direct object creation | No | No |

### When should you use an interface?

- Multiple unrelated classes require common behaviour.
- You want loose coupling.
- You need multiple implementations.

### When should you use an abstract class?

- Related classes share instance variables.
- Common implementation is required.
- Shared constructor logic is required.

---

## 7. Does Java support multiple inheritance?

Java supports multiple inheritance of type through interfaces. A class can extend only one class directly.

### Invalid example

```java
class A {
}

class B {
}

// Compilation error
class C extends A, B {
}
```

### Valid example

```java
interface Camera {
    void takePhoto();
}

interface MusicPlayer {
    void playMusic();
}

class Smartphone implements Camera, MusicPlayer {

    public void takePhoto() {
        System.out.println("Photo captured");
    }

    public void playMusic() {
        System.out.println("Playing music");
    }
}
```

### Diamond problem

Suppose two interfaces provide the same default method.

```java
interface A {
    default void display() {
        System.out.println("A");
    }
}

interface B {
    default void display() {
        System.out.println("B");
    }
}

class C implements A, B {

    @Override
    public void display() {
        A.super.display();
    }
}
```

The implementing class must resolve the conflicting default implementations explicitly.

---

## 8. Difference between method overloading and overriding

### Method overloading

Multiple methods have the same name with different parameter lists.

```java
class Calculator {

    int add(int a, int b) {
        return a + b;
    }

    int add(int a, int b, int c) {
        return a + b + c;
    }

    double add(double a, double b) {
        return a + b;
    }
}
```

### Method overriding

A child class provides its implementation of an inherited instance method.

```java
class Animal {

    void sound() {
        System.out.println("Animal sound");
    }
}

class Dog extends Animal {

    @Override
    void sound() {
        System.out.println("Bark");
    }
}
```

```java
Animal animal = new Dog();

animal.sound();
```

Output

```text
Bark
```

### Comparison

| Overloading | Overriding |
|---|---|
| Compile-time polymorphism | Runtime polymorphism |
| Different parameter lists | Same method signature or compatible subsignature |
| Inheritance optional | Inheritance required |
| Return type alone cannot distinguish methods | Covariant return types allowed |
| Static methods can be overloaded | Static methods are hidden |

---

## 9. Difference between final, finally and finalize

### final

Used to restrict reassignment, overriding or inheritance.

```java
final int age = 25;

// age = 30; Compilation error
```

```java
final class Security {
}
```

```java
class Parent {

    final void display() {
        System.out.println("Hello");
    }
}
```

A final reference can still refer to a mutable object.

### finally

A block associated with exception handling that normally executes when control leaves the try or catch block.

```java
try {

    int number = Integer.parseInt("ABC");

} catch (NumberFormatException e) {

    System.out.println("Invalid number");

} finally {

    System.out.println("Execution completed");
}
```

### finalize()

A legacy method associated with object finalization.

Finalization is unreliable for resource cleanup and has been deprecated for removal since JDK 18. Use try-with-resources for resources such as files and database connections. [docs.oracle.com](https://docs.oracle.com/en/java/javase/25/gctuning/other-considerations.html)

| final | finally | finalize() |
|---|---|---|
| Keyword | Exception-handling block | Legacy method |
| Restricts modification or inheritance | Performs cleanup logic | Legacy finalization mechanism |
| Actively used | Actively used | Deprecated for removal |

---

## 10. Why is String immutable?

An immutable object cannot have its internal value changed after creation.

```java
String name = "Java";

name.concat(" Developer");

System.out.println(name);
```

Output

```text
Java
```

The `concat()` method returns another String. The original String remains unchanged.

```java
name = name.concat(" Developer");

System.out.println(name);
```

Output

```text
Java Developer
```

### Advantages of String immutability

- Safe sharing through the String pool
- Thread-safe sharing of String values
- Stable hash codes
- Reliable HashMap keys
- Reduced risk of unintended modification

### Common interview question

**Can a String variable be reassigned?**

Yes.

```java
String language = "Java";

language = "Python";
```

The reference changes. The original String object remains unchanged.

---

## 11. Difference between StringBuilder and StringBuffer

Both classes provide mutable character sequences.

### StringBuilder

```java
StringBuilder builder = new StringBuilder("Java");

builder.append(" Developer");

System.out.println(builder);
```

### StringBuffer

```java
StringBuffer buffer = new StringBuffer("Java");

buffer.append(" Developer");

System.out.println(buffer);
```

### Comparison

| Feature | StringBuilder | StringBuffer |
|---|---|---|
| Mutable | Yes | Yes |
| Synchronized methods | No | Yes |
| Typical performance | Faster in single-threaded use | Synchronization overhead |
| Suitable for | Local string manipulation | Shared access requiring synchronized operations |

### Coding interview recommendation

Use `StringBuilder` for most DSA string manipulation problems.

```java
StringBuilder result = new StringBuilder();

for (int i = 1; i <= 5; i++) {
    result.append(i);
}

System.out.println(result);
```

Output

```text
12345
```

---

## 12. Difference between ArrayList and LinkedList

### ArrayList

Uses a dynamically resizing array internally.

```java
List<Integer> list = new ArrayList<>();

list.add(10);
list.add(20);
list.add(30);
```

### LinkedList

Uses a doubly linked list internally.

Each node stores:

- Previous node reference
- Current value
- Next node reference

```java
LinkedList<Integer> list = new LinkedList<>();

list.add(10);
list.addFirst(5);
list.addLast(20);
```

### Time complexity

| Operation | ArrayList | LinkedList |
|---|---:|---:|
| Access by index | O(1) | O(n) |
| Search | O(n) | O(n) |
| Insert at beginning | O(n) | O(1) |
| Insert at end | Amortized O(1) | O(1) |
| Delete first | O(n) | O(1) |
| Delete last | O(1) | O(1) |
| Insert at arbitrary index | O(n) | O(n) |

### Important interview point

LinkedList insertion is O(1) when the required node position is already available through an iterator. Finding an arbitrary position can take O(n).

For most general-purpose list operations, ArrayList is a good starting choice.

---

## 13. How does HashMap work internally?

HashMap stores data in key-value pairs.

```java
HashMap<Integer, String> map = new HashMap<>();

map.put(101, "Amit");
map.put(102, "Rahul");
map.put(103, "Riya");
```

### Internal components

- Bucket array
- Hash function
- Node
- Key
- Value
- Linked list
- Red-black tree for heavily populated buckets in modern OpenJDK implementations

### Step-by-step working of put()

Consider:

```java
map.put(101, "Amit");
```

1. HashMap obtains the key's hash code.
2. It processes the hash to distribute keys.
3. It calculates the bucket index.
4. It checks whether the bucket is empty.
5. It compares existing keys when required.
6. It inserts a new entry or updates an existing value.

### Internal flow

```mermaid
flowchart TD
    A["put key and value"] --> B["Calculate hash"]
    B --> C["Find bucket index"]
    C --> D{"Empty bucket?"}
    D -->|Yes| E["Insert entry"]
    D -->|No| F["Compare existing keys"]
    F --> G{"Matching key?"}
    G -->|Yes| H["Update value"]
    G -->|No| I["Add collision entry"]
```

### Hash collision

A collision occurs when different keys map to the same bucket.

HashMap resolves collisions using linked nodes and, under specific conditions, tree-based storage.

### Common OpenJDK HashMap implementation values

| Property | Value |
|---|---:|
| Default initial capacity | 16 |
| Default load factor | 0.75 |
| Treeification threshold | 8 |
| Minimum capacity for treeification | 64 |
| Untreeification threshold used during splitting | 6 |

These are implementation details and should be distinguished from the public Map contract.

### Time complexity

| Operation | Average | Worst case |
|---|---:|---:|
| put() | O(1) amortized | O(n) |
| get() | O(1) | O(n) |
| remove() | O(1) | O(n) |

Tree-based collision handling can improve heavily populated bucket operations to O(log n) under suitable key-ordering conditions.

### Important follow-up questions

- What is a hash collision?
- Why is the load factor 0.75?
- What happens during resizing?
- Can HashMap store null?
- Why should HashMap keys be immutable?
- What happens if two keys have the same hash code?

---

## 14. How does HashSet prevent duplicates?

HashSet internally uses a HashMap in the standard Java implementation.

```java
HashSet<Integer> set = new HashSet<>();

System.out.println(set.add(10));
System.out.println(set.add(20));
System.out.println(set.add(10));
```

Output

```text
true
true
false
```

Conceptually, HashSet stores each element as a HashMap key with a shared dummy value.

```java
map.put(element, PRESENT);
```

### Duplicate detection

1. Calculate the element's hash code.
2. Identify the relevant bucket.
3. Compare potentially matching elements using equality.
4. Reject an equivalent existing element.

Custom objects must implement `equals()` and `hashCode()` consistently for value-based duplicate detection.

---

## 15. Difference between HashMap and ConcurrentHashMap

| Feature | HashMap | ConcurrentHashMap |
|---|---|---|
| Thread-safe | No | Yes |
| Null key | One allowed | Not allowed |
| Null values | Allowed | Not allowed |
| Concurrent modification support | Requires external coordination | Built-in |
| Iterator | Usually fail-fast | Weakly consistent |
| Usage | Single-threaded or externally protected | Concurrent applications |

### Example

```java
ConcurrentHashMap<String, Integer> map =
        new ConcurrentHashMap<>();

map.put("Java", 1);

map.merge("Java", 1, Integer::sum);

System.out.println(map.get("Java"));
```

Output

```text
2
```

### Important interview point

Even with ConcurrentHashMap, a separate `get()` followed by `put()` is not automatically an atomic operation.

Use methods such as:

- `compute()`
- `computeIfAbsent()`
- `merge()`
- `putIfAbsent()`

---

## 16. Difference between Comparable and Comparator

### Comparable

Defines a class's natural ordering.

```java
class Student implements Comparable<Student> {

    int marks;

    Student(int marks) {
        this.marks = marks;
    }

    @Override
    public int compareTo(Student other) {
        return Integer.compare(this.marks, other.marks);
    }
}
```

### Comparator

Defines an external sorting strategy.

```java
Comparator<Student> descending =
        (a, b) -> Integer.compare(b.marks, a.marks);
```

### Comparison

| Comparable | Comparator |
|---|---|
| `compareTo()` | `compare()` |
| Natural ordering | Custom ordering |
| Implemented by the class | Defined externally |
| One natural order | Multiple sorting strategies |
| java.lang | java.util |

### Practical example

```java
students.sort(
    Comparator.comparingInt((Student s) -> s.marks)
              .reversed()
);
```

This sorts students by marks in descending order.

---

## 17. Relationship between equals() and hashCode()

### equals()

Determines whether two objects are logically equal.

### hashCode()

Produces an integer hash used by hash-based data structures.

### Important rules

- Equal objects must have equal hash codes.
- Equal hash codes do not guarantee equal objects.
- Override both methods together when implementing value-based equality.
- Avoid modifying equality-related fields while an object is used as a HashMap key.

### Example

```java
import java.util.Objects;

class Employee {

    private final int id;

    Employee(int id) {
        this.id = id;
    }

    @Override
    public boolean equals(Object obj) {

        if (this == obj) {
            return true;
        }

        if (obj == null || getClass() != obj.getClass()) {
            return false;
        }

        Employee other = (Employee) obj;

        return id == other.id;
    }

    @Override
    public int hashCode() {
        return Objects.hash(id);
    }
}
```

```java
Employee e1 = new Employee(101);
Employee e2 = new Employee(101);

System.out.println(e1.equals(e2));
```

Output

```text
true
```

---

## 18. Difference between checked and unchecked exceptions

### Checked exceptions

The compiler requires these exceptions to be handled or declared.

Examples:

- IOException
- SQLException
- ClassNotFoundException
- InterruptedException

```java
import java.io.*;

class Main {

    public static void main(String[] args) {

        try (FileReader reader =
                     new FileReader("data.txt")) {

            System.out.println(reader.read());

        } catch (IOException e) {

            System.out.println(e.getMessage());
        }
    }
}
```

### Unchecked exceptions

The compiler does not require explicit handling or declaration.

Examples:

- NullPointerException
- ArithmeticException
- ArrayIndexOutOfBoundsException
- IllegalArgumentException
- NumberFormatException

```java
int number = Integer.parseInt("ABC");
```

This throws a `NumberFormatException`.

| Checked | Unchecked |
|---|---|
| Compiler checks handling | Explicit handling optional |
| Often external failure conditions | Frequently programming or input errors |
| Must handle or declare | No mandatory declaration |
| IOException | NullPointerException |

Both kinds of exceptions occur during execution.

---

## 19. How does garbage collection work?

Garbage collection automatically reclaims memory occupied by objects that are no longer reachable from garbage collection roots.

### Example

```java
Student student = new Student(90);

student = null;
```

If no other reachable reference points to that Student object, it becomes eligible for garbage collection.

### Simplified garbage collection process

1. Identify GC roots.
2. Determine which objects remain reachable.
3. Identify unreachable objects.
4. Reclaim their memory.
5. Compact or relocate objects when the collector requires it.

### Common garbage collectors

- Serial GC
- Parallel GC
- G1 GC
- ZGC
- Shenandoah GC

### Important interview questions

**Can we force garbage collection?**

```java
System.gc();
```

This requests garbage collection. Execution is not guaranteed.

**Can Java have memory leaks?**

Yes. Objects that remain reachable unnecessarily can consume memory indefinitely.

Examples include:

- Unbounded static collections
- Unremoved listeners
- Unbounded caches
- Long-lived references to unused objects

---

## 20. Difference between stack and heap memory

### Example

```java
class Student {

    int age = 20;
}

class Main {

    public static void main(String[] args) {

        int number = 10;

        Student student = new Student();
    }
}
```

### Conceptual memory representation

| Data | Typical logical location |
|---|---|
| Local variable `number` | Stack frame |
| Local reference `student` | Stack frame |
| Student object | Heap |
| Instance variable `age` | Inside the heap object |
| Method execution information | Stack frame |

### Comparison

| Stack | Heap |
|---|---|
| Per-thread memory | Shared memory |
| Method frames | Objects and arrays |
| Frames removed on method return | Garbage-collected |
| StackOverflowError | OutOfMemoryError |
| Typically smaller | Typically larger |

The JVM can optimize physical storage, so this table represents the conceptual model used in interviews.

---

## 21. Difference between process and thread

### Process

A process is an executing program with its own operating-system-managed resources and address space.

### Thread

A thread is an execution unit within a process.

### Comparison

| Process | Thread |
|---|---|
| Separate address space | Shares process address space |
| Higher creation overhead | Usually lower creation overhead |
| Inter-process communication | Shared-memory communication |
| Stronger isolation | Shared-state risks |
| Can contain multiple threads | Belongs to a process |

### Java example

```java
class Main {

    public static void main(String[] args) {

        Thread thread = new Thread(() -> {
            System.out.println("Worker thread");
        });

        thread.start();

        System.out.println("Main thread");
    }
}
```

The output order may vary because thread execution depends on scheduling.

---

## 22. How does synchronization work?

Synchronization coordinates access to shared mutable data between multiple threads.

### Problem without synchronization

```java
class Counter {

    int count = 0;

    void increment() {
        count++;
    }
}
```

The operation `count++` involves:

1. Reading the current value.
2. Incrementing the value.
3. Writing the updated value.

Two threads can read the same old value and overwrite each other's changes.

This is called a **race condition**.

### Solution using synchronized

```java
class Counter {

    private int count = 0;

    public synchronized void increment() {
        count++;
    }

    public synchronized int getCount() {
        return count;
    }
}
```

Only one thread at a time can execute code protected by the same object's monitor.

Synchronization also provides memory visibility guarantees.

### Types of synchronization

```java
synchronized void method() {
}
```

```java
synchronized (this) {
    count++;
}
```

```java
static synchronized void method() {
}
```

A static synchronized method locks the class object.

### Alternative using AtomicInteger

```java
AtomicInteger count = new AtomicInteger(0);

count.incrementAndGet();
```

---

## 23. How to create an immutable class?

### Rules

1. Declare the class final or otherwise prevent unsafe subclassing.
2. Make fields private and final.
3. Initialize fields through the constructor.
4. Avoid setter methods.
5. Protect mutable fields through defensive copies.
6. Prevent mutable internal state from escaping.

### Example

```java
import java.util.List;

public final class Employee {

    private final int id;

    private final String name;

    private final List<String> skills;

    public Employee(
            int id,
            String name,
            List<String> skills) {

        this.id = id;
        this.name = name;

        // Create an unmodifiable copy
        this.skills = List.copyOf(skills);
    }

    public int getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public List<String> getSkills() {
        return skills;
    }
}
```

### Why use List.copyOf()?

It prevents changes to the original input list from modifying the Employee object's stored list.

The elements are Strings, which are already immutable. Mutable element types would require additional defensive copying.

---

## 24. How to create a thread-safe Singleton class?

The Singleton design pattern restricts a class to one shared instance within its class-loader scope.

### Method 1 — Eager initialization

```java
class Singleton {

    private static final Singleton INSTANCE =
            new Singleton();

    private Singleton() {
    }

    public static Singleton getInstance() {
        return INSTANCE;
    }
}
```

### Method 2 — Lazy initialization using holder class

```java
class Singleton {

    private Singleton() {
    }

    private static class Holder {

        private static final Singleton INSTANCE =
                new Singleton();
    }

    public static Singleton getInstance() {
        return Holder.INSTANCE;
    }
}
```

### Why is it thread-safe?

Java's class initialization mechanism ensures that the holder class is initialized safely when first accessed.

### Method 3 — Enum Singleton

```java
enum Singleton {

    INSTANCE;

    public void display() {
        System.out.println("Singleton instance");
    }
}
```

Usage

```java
Singleton.INSTANCE.display();
```

### Practice follow-up questions

- Why is the constructor private?
- What is lazy initialization?
- What is double-checked locking?
- Why is volatile required in double-checked locking?
- Can a Singleton contain mutable state?
- Is every Singleton method automatically thread-safe?

Creating an instance safely does not automatically make its mutable operations thread-safe.

---

## 25. Is Java pass by value or pass by reference?

**Java is always pass by value.**

For objects, Java passes a copy of the reference value.

### Example 1 — Primitive data type

```java
class Main {

    static void change(int number) {
        number = 100;
    }

    public static void main(String[] args) {

        int value = 10;

        change(value);

        System.out.println(value);
    }
}
```

Output

```text
10
```

The method receives a copy of `value`.

### Example 2 — Object modification

```java
class Student {
    int marks = 50;
}

class Main {

    static void change(Student student) {
        student.marks = 100;
    }

    public static void main(String[] args) {

        Student s = new Student();

        change(s);

        System.out.println(s.marks);
    }
}
```

Output

```text
100
```

Both references point to the same object.

### Example 3 — Object reassignment

```java
static void change(Student student) {

    student = new Student();

    student.marks = 100;
}
```

If this method replaces the previous `change()` method, the output becomes:

```text
50
```

The method reassigns its own local reference. The original reference remains unchanged.

---

# Module 2 — Interview Coding Practice

## 1. Java output-based questions

### Question 1 — Increment operators

```java
int a = 5;

System.out.println(a++ + ++a);
```

**Answer:** `12`

### Dry run

| Operation | Expression value | Current a |
|---|---:|---:|
| Initial | — | 5 |
| a++ | 5 | 6 |
| ++a | 7 | 7 |
| Addition | 5 + 7 | 7 |

---

### Question 2 — String comparison

```java
String a = "Java";

String b = "Java";

String c = new String("Java");

System.out.println(a == b);
System.out.println(a == c);
System.out.println(a.equals(c));
```

Output

```text
true
false
true
```

`==` compares references for objects. String's `equals()` compares character content.

---

### Question 3 — Integer division

```java
System.out.println(10 / 3);

System.out.println(10.0 / 3);
```

Output

```text
3
3.3333333333333335
```

The first expression uses integer division. The second uses floating-point division.

---

### Question 4 — Method overloading

```java
class Main {

    static void show(int value) {
        System.out.println("Integer");
    }

    static void show(double value) {
        System.out.println("Double");
    }

    public static void main(String[] args) {

        show(10);
        show(10.5);
    }
}
```

Output

```text
Integer
Double
```

---

### Question 5 — Finally block

```java
static int test() {

    try {
        return 10;
    } finally {
        return 20;
    }
}
```

**Answer:** `20`

The return inside finally overrides the pending return from try.

Avoid returning from finally because it can suppress exceptions and unexpected results.

---

## 2. Java MCQ questions

| Question | Options | Answer |
|---|---|---|
| Which keyword prevents inheritance? | static, final, private, this | final |
| Which collection prevents duplicates? | List, Set, Queue, ArrayList | Set |
| Which class is immutable? | StringBuilder, String, StringBuffer | String |
| Which method starts a thread? | run(), start(), execute() | start() |
| Which keyword creates an object? | create, new, object | new |
| Which collection maintains insertion order and uniqueness? | HashSet, LinkedHashSet, TreeSet | LinkedHashSet |
| Which exception occurs for integer division by zero? | IOException, ArithmeticException, SQLException | ArithmeticException |
| Which keyword refers to the current object? | super, this, static | this |
| Which interface defines natural ordering? | Comparator, Comparable, Iterable | Comparable |
| Which class provides mutable unsynchronized strings? | String, StringBuffer, StringBuilder | StringBuilder |

---

## 3. Java error-finding questions

### Question 1 — Uninitialized variable

```java
int number;

System.out.println(number);
```

**Error:** Local variable might not have been initialized.

Correct code

```java
int number = 0;

System.out.println(number);
```

### Question 2 — Array index error

```java
int[] arr = {10, 20, 30};

System.out.println(arr[3]);
```

**Error:** ArrayIndexOutOfBoundsException.

Correct code

```java
System.out.println(arr[arr.length - 1]);
```

### Question 3 — Static context error

```java
class Main {

    int value = 10;

    public static void main(String[] args) {

        System.out.println(value);
    }
}
```

Correct code

```java
Main object = new Main();

System.out.println(object.value);
```

---

## 4. Java code debugging

### Problem — Find the largest element

Incorrect code

```java
int[] arr = {-10, -5, -20};

int max = 0;

for (int number : arr) {

    if (number > max) {
        max = number;
    }
}

System.out.println(max);
```

Incorrect output

```text
0
```

Expected output

```text
-5
```

### Why is it incorrect?

All elements are negative. Every array element is smaller than the initial value of zero.

### Correct solution

```java
class Solution {

    public int findLargest(int[] arr) {

        // Handle invalid input
        if (arr == null || arr.length == 0) {
            throw new IllegalArgumentException(
                "Array cannot be empty"
            );
        }

        // Assume first element is largest
        int max = arr[0];

        // Compare remaining elements
        for (int i = 1; i < arr.length; i++) {

            if (arr[i] > max) {
                max = arr[i];
            }
        }

        return max;
    }
}
```

Time complexity — O(n)

Space complexity — O(1)

---

## 5. Java pseudocode questions

### Question 1

```text
SET sum = 0

FOR i = 1 TO 5
    sum = sum + i
END FOR

PRINT sum
```

### Dry run

| i | sum |
|---:|---:|
| 1 | 1 |
| 2 | 3 |
| 3 | 6 |
| 4 | 10 |
| 5 | 15 |

Answer — `15`

### Question 2

```text
SET n = 1234
SET result = 0

WHILE n > 0
    digit = n MOD 10
    result = result * 10 + digit
    n = n DIV 10
END WHILE

PRINT result
```

Answer — `4321`

The algorithm reverses a positive integer.

### Additional practice

- Predict nested loop output.
- Trace recursive function calls.
- Find the number of loop iterations.
- Identify infinite loops.
- Calculate array sums.
- Trace bitwise operations.
- Determine the final variable values.

---

## 6. OOP scenario-based questions

### Scenario — Design a payment system

Requirements:

- Support UPI payments.
- Support credit card payments.
- Support additional payment methods.
- Avoid changing existing checkout logic when adding a payment method.

### Solution using polymorphism

```java
interface Payment {

    void pay(double amount);
}

class UpiPayment implements Payment {

    public void pay(double amount) {
        System.out.println("UPI payment " + amount);
    }
}

class CardPayment implements Payment {

    public void pay(double amount) {
        System.out.println("Card payment " + amount);
    }
}

class Checkout {

    public void processPayment(
            Payment payment,
            double amount) {

        payment.pay(amount);
    }
}
```

Usage

```java
Checkout checkout = new Checkout();

checkout.processPayment(new UpiPayment(), 500);

checkout.processPayment(new CardPayment(), 1000);
```

Concepts covered:

- Abstraction
- Interfaces
- Runtime polymorphism
- Dependency inversion
- Open/Closed Principle

For production financial calculations, use an appropriate decimal or minor-unit representation instead of `double`.

### Additional scenario questions

- Design an ATM system.
- Design a library management system.
- Design a parking lot.
- Design a notification system.
- Design an employee payroll system.
- Design a shopping cart.
- Design a vehicle rental system.
- Design an event registration system.
- Design a food delivery system.
- Design a hotel booking system.

---

## 7. Collections-based coding questions

### Problem — Count frequency of array elements

Input

```java
int[] nums = {1, 2, 2, 3, 3, 3};
```

Expected frequencies

```text
1 → 1
2 → 2
3 → 3
```

### Java solution

```java
import java.util.*;

class Main {

    public static void main(String[] args) {

        int[] nums = {1, 2, 2, 3, 3, 3};

        // Store each number and its frequency
        Map<Integer, Integer> map = new HashMap<>();

        for (int num : nums) {

            // Read existing count or use zero
            int count = map.getOrDefault(num, 0);

            // Increase frequency
            map.put(num, count + 1);
        }

        System.out.println(map);
    }
}
```

### Dry run

| Number | Map after processing |
|---:|---|
| 1 | `{1=1}` |
| 2 | `{1=1, 2=1}` |
| 2 | `{1=1, 2=2}` |
| 3 | `{1=1, 2=2, 3=1}` |
| 3 | `{1=1, 2=2, 3=2}` |
| 3 | `{1=1, 2=2, 3=3}` |

HashMap does not guarantee iteration order.

Average time complexity — O(n)

Space complexity — O(k), where k is the number of distinct elements.

### Additional questions

1. Remove duplicate elements.
2. Find the first non-repeating character.
3. Find duplicate characters.
4. Sort employees by salary.
5. Sort a map by value.
6. Find common elements between arrays.
7. Find the top K frequent elements.
8. Group anagrams.
9. Implement an LRU cache.
10. Merge two HashMaps.
11. Find the first repeating element.
12. Implement a custom priority queue.

---

## 8. Stream API coding questions

Consider:

```java
List<Integer> numbers =
        List.of(10, 15, 20, 25, 30, 30);
```

### Find even numbers

```java
List<Integer> result = numbers.stream()
        .filter(n -> n % 2 == 0)
        .toList();
```

Output

```text
[10, 20, 30, 30]
```

### Find the square of each number

```java
List<Integer> result = numbers.stream()
        .map(n -> n * n)
        .toList();
```

### Remove duplicates

```java
List<Integer> result = numbers.stream()
        .distinct()
        .toList();
```

### Find maximum

```java
int maximum = numbers.stream()
        .max(Integer::compare)
        .orElseThrow();
```

### Find sum

```java
int sum = numbers.stream()
        .mapToInt(Integer::intValue)
        .sum();
```

### Find second-largest distinct number

```java
int secondLargest = numbers.stream()
        .distinct()
        .sorted(Comparator.reverseOrder())
        .skip(1)
        .findFirst()
        .orElseThrow();
```

Output

```text
25
```

### Count frequencies

```java
Map<Integer, Long> frequency =
        numbers.stream()
            .collect(
                Collectors.groupingBy(
                    Function.identity(),
                    Collectors.counting()
                )
            );
```

### Additional Stream API practice

- Group employees by department.
- Find the highest-paid employee.
- Calculate average salary.
- Partition even and odd numbers.
- Convert a list into a map.
- Flatten nested lists.
- Find duplicate elements.
- Sort strings by length.
- Join strings using a delimiter.
- Find employees earning above average.

---

## 9. Exception handling scenarios

### Scenario — Insufficient bank balance

```java
class InsufficientBalanceException
        extends Exception {

    public InsufficientBalanceException(
            String message) {

        super(message);
    }
}

class Account {

    private int balance = 1000;

    public void withdraw(int amount)
            throws InsufficientBalanceException {

        if (amount <= 0) {
            throw new IllegalArgumentException(
                "Amount must be positive"
            );
        }

        if (amount > balance) {
            throw new InsufficientBalanceException(
                "Insufficient balance"
            );
        }

        balance -= amount;
    }
}
```

### Practice scenarios

- Invalid age exception
- User not found
- Duplicate email registration
- Invalid file format
- Database connection failure
- Invalid transaction amount
- Product out of stock
- Event registration limit exceeded

---

## 10. Multithreading scenarios

### Problem — Two threads incrementing a shared counter

```java
import java.util.concurrent.atomic.AtomicInteger;

class Main {

    public static void main(String[] args)
            throws InterruptedException {

        AtomicInteger count = new AtomicInteger();

        Runnable task = () -> {

            for (int i = 0; i < 1000; i++) {

                count.incrementAndGet();
            }
        };

        Thread t1 = new Thread(task);

        Thread t2 = new Thread(task);

        t1.start();

        t2.start();

        // Wait for both threads to complete
        t1.join();

        t2.join();

        System.out.println(count.get());
    }
}
```

Output

```text
2000
```

### Practice questions

- Print odd and even numbers using two threads.
- Implement producer-consumer.
- Demonstrate a race condition.
- Prevent deadlock.
- Implement a thread-safe counter.
- Execute tasks using ExecutorService.
- Combine asynchronous tasks using CompletableFuture.
- Implement a thread-safe cache.
- Simulate concurrent ticket booking.

---

## 11. Code optimization questions

### Problem — Check whether an array contains duplicates

### Brute-force approach

```java
public boolean containsDuplicate(int[] nums) {

    for (int i = 0; i < nums.length; i++) {

        for (int j = i + 1; j < nums.length; j++) {

            if (nums[i] == nums[j]) {
                return true;
            }
        }
    }

    return false;
}
```

Time complexity — O(n²)

Space complexity — O(1)

### Optimized approach using HashSet

```java
public boolean containsDuplicate(int[] nums) {

    Set<Integer> set = new HashSet<>();

    for (int num : nums) {

        // add() returns false for an existing element
        if (!set.add(num)) {
            return true;
        }
    }

    return false;
}
```

Average time complexity — O(n)

Space complexity — O(n)

### Optimization concepts

- Replace repeated searches with hashing.
- Use two pointers on sorted arrays.
- Use sliding windows for suitable subarray problems.
- Apply prefix sums for repeated range queries.
- Use binary search on monotonic conditions.
- Use memoization for overlapping subproblems.
- Avoid repeated immutable String concatenation.

---

## 12. Time and space complexity questions

| Code pattern | Time complexity |
|---|---:|
| Direct array access | O(1) |
| Binary search | O(log n) |
| Single traversal | O(n) |
| Merge sort | O(n log n) |
| Two full nested loops | O(n²) |
| Three full nested loops | O(n³) |
| Generate all subsets | O(2ⁿ) recursive states |
| Generate permutations | O(n!) leaf states |

Materializing every subset or permutation adds the cost of copying its elements.

### Question 1

```java
for (int i = 1; i < n; i *= 2) {
    System.out.println(i);
}
```

Answer — O(log n), assuming arithmetic remains within range.

### Question 2

```java
for (int i = 0; i < n; i++) {

    for (int j = 0; j < i; j++) {

        System.out.println(j);
    }
}
```

Answer — O(n²)

Total iterations:

\[
0+1+2+\dots+(n-1)=\frac{n(n-1)}{2}
\]

### Question 3

```java
for (int i = 0; i < n; i++) {
    System.out.println(i);
}

for (int j = 0; j < n; j++) {
    System.out.println(j);
}
```

Answer — O(n)

\[
O(n)+O(n)=O(2n)=O(n)
\]

---

# PART 4 — Java Development

# Module 1 — Database Connectivity

## 1. JDBC architecture

JDBC stands for **Java Database Connectivity**.

It provides a standard Java API for communicating with relational databases.

### JDBC architecture

```mermaid
flowchart TD
    A["Java Application"] --> B["JDBC API"]
    B --> C["DriverManager or DataSource"]
    C --> D["JDBC Driver"]
    D --> E["Relational Database"]
```

### Important JDBC components

| Component | Responsibility |
|---|---|
| DriverManager | Obtains database connections through drivers |
| DataSource | Provides database connections |
| Connection | Represents a database session |
| Statement | Executes SQL statements |
| PreparedStatement | Executes parameterized SQL |
| CallableStatement | Calls stored procedures |
| ResultSet | Provides access to query results |
| SQLException | Represents database-related errors |

---

## 2. Database connections

### Example using MySQL

```java
import java.sql.*;

class DatabaseConnection {

    public static void main(String[] args) {

        String url = "jdbc:mysql://localhost:3306/company";

        String username = System.getenv("DB_USER");

        String password = System.getenv("DB_PASSWORD");

        try (Connection connection =
                 DriverManager.getConnection(
                     url, username, password)) {

            System.out.println("Database connected");

        } catch (SQLException e) {

            System.err.println("Connection failed");
        }
    }
}
```

### Requirements

- Java JDK
- MySQL server
- MySQL JDBC driver
- Existing database
- Valid database credentials

### Topics to learn

- JDBC URLs
- Driver loading
- Database authentication
- Environment variables
- Connection lifecycle
- Resource management
- SQL exception handling

---

## 3. Statement and PreparedStatement

### Statement

```java
Statement statement = connection.createStatement();

ResultSet rs = statement.executeQuery(
    "SELECT id, name FROM employees"
);
```

### PreparedStatement

```java
String sql =
        "SELECT id, name FROM employees WHERE id = ?";

try (PreparedStatement ps =
         connection.prepareStatement(sql)) {

    ps.setInt(1, 101);

    try (ResultSet rs = ps.executeQuery()) {

        while (rs.next()) {
            System.out.println(rs.getString("name"));
        }
    }
}
```

### Comparison

| Statement | PreparedStatement |
|---|---|
| Typically used for fixed SQL | Supports bound parameters |
| Manual concatenation can introduce SQL injection | Separates parameter values from SQL structure |
| Limited parameter reuse | Can reuse statements with different values |
| `createStatement()` | `prepareStatement()` |

Use PreparedStatement for user-supplied values.

---

## 4. ResultSet

A ResultSet provides access to rows returned by a database query.

```java
while (rs.next()) {

    int id = rs.getInt("id");

    String name = rs.getString("name");

    double salary = rs.getDouble("salary");

    System.out.println(
        id + " " + name + " " + salary
    );
}
```

### Important methods

| Method | Purpose |
|---|---|
| next() | Move to the next row |
| getInt() | Read integer value |
| getString() | Read String value |
| getDouble() | Read double value |
| getDate() | Read date |
| getObject() | Read a database value as an object |
| wasNull() | Check whether the last retrieved value was SQL NULL |
| close() | Release resources |

---

## 5. CRUD operations

CRUD stands for:

- Create
- Read
- Update
- Delete

### Create table

```sql
CREATE TABLE employees (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    salary DECIMAL(10,2) NOT NULL
);
```

### Create — INSERT

```java
String sql =
    "INSERT INTO employees(name, email, salary) VALUES (?, ?, ?)";

try (PreparedStatement ps =
         connection.prepareStatement(sql)) {

    ps.setString(1, "Rahul");

    ps.setString(2, "rahul@example.com");

    ps.setBigDecimal(
        3, new java.math.BigDecimal("50000.00")
    );

    int rows = ps.executeUpdate();

    System.out.println(rows + " row inserted");
}
```

### Read — SELECT

```java
String sql = "SELECT * FROM employees";

try (PreparedStatement ps =
         connection.prepareStatement(sql);

     ResultSet rs = ps.executeQuery()) {

    while (rs.next()) {
        System.out.println(rs.getString("name"));
    }
}
```

### Update — UPDATE

```java
String sql =
    "UPDATE employees SET salary = ? WHERE id = ?";

try (PreparedStatement ps =
         connection.prepareStatement(sql)) {

    ps.setBigDecimal(
        1, new java.math.BigDecimal("60000.00")
    );

    ps.setInt(2, 1);

    ps.executeUpdate();
}
```

### Delete — DELETE

```java
String sql = "DELETE FROM employees WHERE id = ?";

try (PreparedStatement ps =
         connection.prepareStatement(sql)) {

    ps.setInt(1, 1);

    ps.executeUpdate();
}
```

---

## 6. Transactions

A transaction groups database operations into one logical unit of work.

### Example — Bank transfer

Suppose Account A transfers ₹500 to Account B.

| Account | Before | After |
|---|---:|---:|
| A | ₹2,000 | ₹1,500 |
| B | ₹1,000 | ₹1,500 |

Both updates must succeed together.

### JDBC transaction structure

```java
connection.setAutoCommit(false);

try {

    // Deduct amount from source account
    debitAccount(connection);

    // Add amount to destination account
    creditAccount(connection);

    // Save both operations
    connection.commit();

} catch (SQLException e) {

    // Undo both operations
    connection.rollback();

    throw e;

} finally {

    connection.setAutoCommit(true);
}
```

This example illustrates transaction control. The debit and credit methods must validate account existence, sufficient funds and affected row counts.

### Important methods

- `setAutoCommit(false)`
- `commit()`
- `rollback()`
- `setSavepoint()`
- `setTransactionIsolation()`

---

## 7. Connection pooling

Creating a new physical database connection for every request can be expensive.

Connection pooling maintains reusable connections.

```mermaid
flowchart TD
    A["API Request 1"] --> P["Connection Pool"]
    B["API Request 2"] --> P
    C["API Request 3"] --> P
    P --> D["Connection 1"]
    P --> E["Connection 2"]
    P --> F["Connection 3"]
    D --> G["Database"]
    E --> G
    F --> G
```

### Benefits

- Reduced connection creation overhead
- Controlled database connection usage
- Better resource utilization
- Improved application throughput

### Tools to learn

- HikariCP
- Apache Commons DBCP
- DataSource

### JDBC practice projects

1. Student management system.
2. Employee management system.
3. Library management system.
4. Bank transaction system.
5. Inventory management system.

---

# Module 2 — Java Backend Development

## 1. Maven and Gradle

Both are Java build automation and dependency management tools.

| Feature | Maven | Gradle |
|---|---|---|
| Configuration | pom.xml | build.gradle or build.gradle.kts |
| Language | XML | Groovy or Kotlin |
| Dependency management | Yes | Yes |
| Build automation | Yes | Yes |
| Customization | Convention-based | Highly flexible |

### Maven commands

```bash
mvn clean

mvn compile

mvn test

mvn package

mvn clean install

mvn spring-boot:run
```

### Gradle commands

```bash
gradlew.bat clean

gradlew.bat build

gradlew.bat test

gradlew.bat bootRun
```

These Gradle examples use the Windows Gradle wrapper.

### Topics to learn

- Dependency management
- Build lifecycle
- Plugins
- Maven repositories
- Dependency scopes
- Multi-module projects
- Build profiles
- JAR packaging

---

## 2. Spring Framework

Spring is a Java framework used to develop modular enterprise applications.

### Core concepts

- Inversion of Control
- Dependency Injection
- Spring Beans
- ApplicationContext
- Bean lifecycle
- Aspect-Oriented Programming
- Transaction management
- Spring MVC

### Important annotations

| Annotation | Purpose |
|---|---|
| @Component | Generic Spring-managed component |
| @Service | Business logic component |
| @Repository | Data access component |
| @Controller | MVC controller |
| @RestController | REST controller |
| @Configuration | Configuration class |
| @Bean | Registers a bean |
| @Autowired | Dependency injection |
| @Value | Injects configuration values |

---

## 3. Spring Boot

Spring Boot simplifies building and running Spring applications.

### Important features

- Auto-configuration
- Starter dependencies
- Embedded web servers
- External configuration
- Application profiles
- Production monitoring through Actuator

### Basic application

```java
@SpringBootApplication
public class Application {

    public static void main(String[] args) {

        SpringApplication.run(
            Application.class, args
        );
    }
}
```

### First REST API

```java
@RestController
@RequestMapping("/api")
public class HelloController {

    @GetMapping("/hello")
    public String hello() {
        return "Hello Java Developer";
    }
}
```

Endpoint

```http
GET /api/hello
```

---

## 4. Dependency injection

Dependency injection means an object's required dependencies are provided externally.

### Constructor injection

```java
@Service
class EmailService {

    public void sendEmail() {
        System.out.println("Email sent");
    }
}
```

```java
@Service
class UserService {

    private final EmailService emailService;

    public UserService(EmailService emailService) {

        this.emailService = emailService;
    }

    public void registerUser() {

        emailService.sendEmail();
    }
}
```

Spring supplies the EmailService object when creating UserService.

### Advantages

- Loose coupling
- Easier unit testing
- Better maintainability
- Clear dependencies
- Easier implementation replacement

---

## 5. REST API development

REST APIs allow clients and servers to communicate using HTTP.

### Employee management endpoints

| Method | Endpoint | Operation |
|---|---|---|
| GET | `/api/employees` | Retrieve employees |
| GET | `/api/employees/{id}` | Retrieve one employee |
| POST | `/api/employees` | Create employee |
| PUT | `/api/employees/{id}` | Replace employee |
| PATCH | `/api/employees/{id}` | Partially update employee |
| DELETE | `/api/employees/{id}` | Delete employee |

### Important HTTP status codes

| Status | Meaning |
|---:|---|
| 200 | OK |
| 201 | Created |
| 204 | No Content |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 409 | Conflict |
| 500 | Internal Server Error |

### Topics to practise

- Request body
- Response body
- Path variables
- Query parameters
- HTTP headers
- JSON serialization
- ResponseEntity
- API versioning
- Idempotency
- Postman testing

---

## 6. Spring MVC

Spring MVC follows the Model-View-Controller architectural pattern.

### Backend request flow

```mermaid
flowchart TD
    A["React Frontend"] --> B["DispatcherServlet"]
    B --> C["Controller"]
    C --> D["Service"]
    D --> E["Repository"]
    E --> F["Database"]
    F --> E
    E --> D
    D --> C
    C --> G["JSON Response"]
```

| Layer | Responsibility |
|---|---|
| Controller | Handles HTTP requests and responses |
| Service | Implements business rules |
| Repository | Performs data access |
| Entity | Represents persistent data |
| DTO | Defines API data |
| Mapper | Converts entities and DTOs |

---

## 7. Hibernate

Hibernate is an Object-Relational Mapping framework and a JPA implementation.

It maps Java objects to relational database tables.

```java
@Entity
@Table(name = "employees")
public class Employee {

    @Id
    @GeneratedValue(
        strategy = GenerationType.IDENTITY
    )
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(unique = true, nullable = false)
    private String email;

    protected Employee() {
    }

    public Employee(String name, String email) {

        this.name = name;
        this.email = email;
    }

    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public String getEmail() {
        return email;
    }
}
```

### Important topics

- Entity lifecycle
- Persistence context
- EntityManager
- Dirty checking
- Lazy loading
- Eager loading
- Cascading
- Fetch strategies
- First-level cache
- Second-level cache
- N+1 query problem
- Optimistic locking
- Pessimistic locking

### Relationships

| Annotation | Example |
|---|---|
| @OneToOne | User and profile |
| @OneToMany | Department and employees |
| @ManyToOne | Employee and department |
| @ManyToMany | Students and courses |

---

## 8. Spring Data JPA

Spring Data JPA simplifies repository implementation.

```java
public interface EmployeeRepository
        extends JpaRepository<Employee, Long> {

    Optional<Employee> findByEmail(String email);

    boolean existsByEmail(String email);

    List<Employee> findByNameContainingIgnoreCase(
        String name
    );
}
```

### Common methods

```java
repository.save(employee);

repository.findAll();

repository.findById(1L);

repository.deleteById(1L);

repository.existsById(1L);

repository.count();
```

### Custom query

```java
@Query("""
    SELECT e
    FROM Employee e
    WHERE e.name = :name
""")
List<Employee> searchByName(
    @Param("name") String name
);
```

---

## 9. DTO and entity mapping

DTO stands for Data Transfer Object.

### Request DTO

```java
public record EmployeeRequest(

    @NotBlank
    String name,

    @NotBlank
    @Email
    String email

) {
}
```

### Response DTO

```java
public record EmployeeResponse(

    Long id,

    String name,

    String email

) {
}
```

### Entity to DTO conversion

```java
public EmployeeResponse toResponse(
        Employee employee) {

    return new EmployeeResponse(
        employee.getId(),
        employee.getName(),
        employee.getEmail()
    );
}
```

### Why use DTOs?

- Control exposed data.
- Keep database and API models separate.
- Apply request validation.
- Avoid exposing sensitive fields.
- Simplify API changes.

---

## 10. Input validation

### Important validation annotations

| Annotation | Purpose |
|---|---|
| @NotNull | Reject null |
| @NotEmpty | Reject null or empty values |
| @NotBlank | Reject null, empty and whitespace-only text |
| @Email | Validate email format |
| @Size | Validate length or collection size |
| @Min | Minimum numeric value |
| @Max | Maximum numeric value |
| @Positive | Require positive number |
| @Pattern | Validate using regular expression |
| @Future | Require future date |

### Example

```java
@PostMapping
public ResponseEntity<EmployeeResponse> create(
        @Valid @RequestBody EmployeeRequest request) {

    EmployeeResponse response =
            employeeService.create(request);

    return ResponseEntity
            .status(HttpStatus.CREATED)
            .body(response);
}
```

---

## 11. Global exception handling

Centralized exception handling provides consistent API error responses.

```java
class ResourceNotFoundException
        extends RuntimeException {

    public ResourceNotFoundException(
            String message) {

        super(message);
    }
}
```

```java
@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(
        ResourceNotFoundException.class
    )
    public ResponseEntity<Map<String, String>>
            handleNotFound(
                ResourceNotFoundException ex) {

        return ResponseEntity
            .status(HttpStatus.NOT_FOUND)
            .body(Map.of(
                "message", ex.getMessage()
            ));
    }
}
```

### Example response

```json
{
  "message": "Employee not found"
}
```

### Exceptions to handle

- Resource not found
- Validation failure
- Duplicate data
- Invalid request format
- Business rule violation
- Database errors
- Unexpected server errors

---

## 12. Spring Security

Spring Security provides authentication, authorization and web application security features.

### Authentication

Verifies the identity of a user.

### Authorization

Determines what an authenticated user is allowed to access.

### Important topics

- SecurityFilterChain
- PasswordEncoder
- UserDetails
- UserDetailsService
- AuthenticationManager
- SecurityContext
- Role-based authorization
- Method-level security
- CORS
- CSRF protection
- Session management

### Practical role-based scenario

| Operation | User | Admin |
|---|---|---|
| View own profile | Yes | Yes |
| Update own profile | Yes | Yes |
| View all users | No | Yes |
| Delete users | No | Yes |
| Manage roles | No | Yes |

Also practise ownership-based access so users cannot retrieve another user's private resources simply by changing an ID.

---

## 13. JWT authentication

JWT stands for JSON Web Token.

A commonly used signed JWT contains three sections.

- Header
- Payload
- Signature

### Authentication flow

```mermaid
sequenceDiagram
    participant U as User
    participant C as Frontend
    participant A as Auth Server
    participant R as Resource API
    U->>C: Enter credentials
    C->>A: Authenticate
    A->>A: Verify credentials
    A-->>C: Return access token
    C->>R: Request with bearer token
    R->>R: Validate token and permissions
    R-->>C: Return permitted data
```

### Important concepts

- Access token
- Refresh token
- Token expiration
- Token signature
- Claims
- Issuer
- Audience
- Token revocation
- Role-based access

A signed JWT payload is generally readable. Avoid placing passwords or confidential information inside it.

Spring Security's OAuth2 Resource Server support provides JWT decoding and validation facilities. Applications should validate signatures, expiration, expected issuer and intended audience as appropriate. [docs.spring.io](https://docs.spring.io/spring-security/reference/servlet/oauth2/resource-server/jwt.html)

---

## 14. Pagination and sorting

Pagination divides large datasets into smaller responses.

Example request

```http
GET /api/employees?page=0&size=10&sort=name,asc
```

### Spring Data JPA example

```java
Pageable pageable = PageRequest.of(
    0,
    10,
    Sort.by("name").ascending()
        .and(Sort.by("id").ascending())
);

Page<Employee> employees =
        employeeRepository.findAll(pageable);
```

### Important concepts

- Page
- Pageable
- PageRequest
- Sort
- Slice
- Offset pagination
- Cursor pagination
- Stable sorting
- Maximum page size

---

## 15. JUnit

JUnit is a Java testing framework.

### Example

```java
class Calculator {

    int add(int a, int b) {
        return a + b;
    }
}
```

```java
class CalculatorTest {

    @Test
    void shouldAddTwoNumbers() {

        Calculator calculator = new Calculator();

        int result = calculator.add(10, 20);

        assertEquals(30, result);
    }
}
```

### Important annotations

- @Test
- @BeforeEach
- @AfterEach
- @BeforeAll
- @AfterAll
- @ParameterizedTest
- @DisplayName
- @Disabled

### Important assertions

```java
assertEquals(expected, actual);

assertTrue(condition);

assertFalse(condition);

assertNotNull(object);

assertThrows(
    IllegalArgumentException.class,
    () -> method()
);
```

---

## 16. Mockito

Mockito creates mock dependencies for unit testing.

### Example

```java
@ExtendWith(MockitoExtension.class)
class EmployeeServiceTest {

    @Mock
    EmployeeRepository repository;

    @InjectMocks
    EmployeeService service;

    @Test
    void shouldFindEmployee() {

        Employee employee =
            new Employee(
                "Rahul",
                "rahul@example.com"
            );

        when(repository.findById(1L))
            .thenReturn(Optional.of(employee));

        Employee result = service.findById(1L);

        assertEquals("Rahul", result.getName());

        verify(repository).findById(1L);
    }
}
```

This example assumes `EmployeeService.findById()` returns an Employee.

### Topics

- Mock
- Spy
- Stub
- InjectMocks
- when()
- thenReturn()
- thenThrow()
- verify()
- ArgumentCaptor
- Argument matchers

---

## 17. Logging

Logging records application execution details for monitoring and debugging.

```java
private static final Logger log =
    LoggerFactory.getLogger(EmployeeService.class);
```

```java
log.info("Employee created with ID {}", id);

log.debug("Fetching employee {}", id);

log.warn("Employee {} was not found", id);

log.error("Employee creation failed", exception);
```

### Logging levels

| Level | Purpose |
|---|---|
| TRACE | Detailed execution information |
| DEBUG | Development and debugging |
| INFO | Normal application events |
| WARN | Potential problems |
| ERROR | Operation failures |

Avoid logging passwords, access tokens and sensitive personal information.

---

# Recommended Java Backend Project

Since you have already worked on EventHive using the MERN stack, you can rebuild its backend using Java and Spring Boot.

## Event Management and Registration System

### Technology stack

| Layer | Technology |
|---|---|
| Frontend | React |
| Backend | Spring Boot |
| Database | PostgreSQL or MySQL |
| ORM | Hibernate |
| Repository | Spring Data JPA |
| Authentication | Spring Security and JWT |
| Testing | JUnit and Mockito |
| Build tool | Maven |
| API testing | Postman |
| Deployment | Docker |
| Version control | Git and GitHub |

### Features

- Organization registration
- Login and authentication
- Role-based access
- Event CRUD
- Ticket categories
- Registration form management
- Event publishing
- Seat availability
- Concurrent booking prevention
- Email confirmation
- Search and filtering
- Pagination
- Dashboard statistics
- CSV export
- Global exception handling
- Unit and integration testing

### Recommended package structure

```text
com.eventhive
  config
  controller
  service
  repository
  entity
  dto
  mapper
  security
  exception
  validation
  util
  EventHiveApplication.java
```

This project will help you explain backend architecture, database transactions, authentication, concurrency and testing during interviews.

---

# PART 5 — Placement Computer Science Fundamentals

# Module 1 — DBMS

## 1. Keys

| Key | Explanation |
|---|---|
| Primary key | Uniquely identifies a row |
| Foreign key | References a key in another or the same table |
| Candidate key | Minimal set of columns that uniquely identifies a row |
| Super key | Any set of columns that uniquely identifies a row |
| Alternate key | Candidate key that was not selected as primary |
| Composite key | Key containing multiple columns |
| Unique key | Enforces uniqueness according to database rules |
| Surrogate key | Artificial identifier such as generated ID |

## 2. Normalization

Normalization organizes database tables to reduce redundancy and modification anomalies.

| Normal form | Main requirement |
|---|---|
| 1NF | Atomic attribute values |
| 2NF | 1NF and no partial dependency of non-prime attributes on candidate keys |
| 3NF | Removes problematic transitive dependencies |
| BCNF | Every determinant of a non-trivial functional dependency is a superkey |
| 4NF | Handles non-trivial multivalued dependencies |
| 5NF | Handles join dependencies |

### Anomalies

- Insertion anomaly
- Update anomaly
- Deletion anomaly

## 3. ACID properties

| Property | Meaning |
|---|---|
| Atomicity | All transaction operations succeed together or are rolled back |
| Consistency | Transactions preserve database rules |
| Isolation | Concurrent transactions follow defined visibility guarantees |
| Durability | Committed changes survive supported failures |

## 4. Indexing

An index is a data structure that helps the database locate matching records efficiently.

### Topics

- B-tree and B+ tree
- Hash index
- Clustered index
- Non-clustered index
- Composite index
- Unique index
- Covering index
- Query execution plans

Indexes improve suitable read operations but require storage and additional write maintenance.

## 5. Concurrency control

Learn:

- Dirty read
- Non-repeatable read
- Phantom read
- Lost update
- Shared locks
- Exclusive locks
- Deadlock
- Optimistic locking
- Pessimistic locking
- MVCC

### Isolation levels

- Read Uncommitted
- Read Committed
- Repeatable Read
- Serializable

### Important DBMS interview questions

1. What is normalization?
2. What is denormalization?
3. Explain primary key and unique key.
4. What are ACID properties?
5. What is an index?
6. What is a database transaction?
7. Explain clustered and non-clustered indexes.
8. What is a deadlock?
9. What is referential integrity?
10. Explain optimistic and pessimistic locking.
11. What is a stored procedure?
12. What is a trigger?
13. What is a view?
14. What is database partitioning?
15. What is the difference between SQL and NoSQL?

---

# Module 2 — SQL

Assume the following table for practice.

| id | name | department | salary |
|---:|---|---|---:|
| 1 | Rahul | IT | 50000 |
| 2 | Riya | HR | 40000 |
| 3 | Amit | IT | 70000 |
| 4 | Priya | HR | 60000 |
| 5 | Arjun | Sales | 80000 |

## 1. Basic SQL

```sql
SELECT * FROM employees;
```

```sql
SELECT name, salary
FROM employees
WHERE salary > 50000;
```

```sql
SELECT *
FROM employees
ORDER BY salary DESC;
```

## 2. Aggregate functions

```sql
SELECT
    COUNT(*) AS total_employees,
    SUM(salary) AS total_salary,
    AVG(salary) AS average_salary,
    MAX(salary) AS highest_salary,
    MIN(salary) AS lowest_salary
FROM employees;
```

## 3. GROUP BY and HAVING

```sql
SELECT department, AVG(salary) AS average_salary
FROM employees
GROUP BY department
HAVING AVG(salary) > 50000;
```

## 4. Joins

| Join | Result |
|---|---|
| INNER JOIN | Matching rows |
| LEFT JOIN | All left rows and their matches |
| RIGHT JOIN | All right rows and their matches |
| FULL OUTER JOIN | Matching and unmatched rows from both sides |
| CROSS JOIN | All combinations |
| SELF JOIN | A table joined with itself |

Database support for individual join types varies.

## 5. Subqueries

### Find employees earning above average

```sql
SELECT *
FROM employees
WHERE salary > (
    SELECT AVG(salary)
    FROM employees
);
```

### Find second-highest distinct salary

```sql
SELECT MAX(salary) AS second_highest
FROM employees
WHERE salary < (
    SELECT MAX(salary)
    FROM employees
);
```

Result — `70000`

## 6. Common Table Expressions

```sql
WITH HighSalaryEmployees AS (

    SELECT *
    FROM employees
    WHERE salary > 50000

)

SELECT *
FROM HighSalaryEmployees;
```

## 7. Window functions

### Rank employees by salary

```sql
SELECT
    name,
    salary,
    DENSE_RANK() OVER (
        ORDER BY salary DESC
    ) AS salary_rank
FROM employees;
```

### Find highest-paid employees in each department

```sql
WITH RankedEmployees AS (

    SELECT
        name,
        department,
        salary,
        DENSE_RANK() OVER (
            PARTITION BY department
            ORDER BY salary DESC
        ) AS salary_rank
    FROM employees

)

SELECT *
FROM RankedEmployees
WHERE salary_rank = 1;
```

### Important window functions

- ROW_NUMBER()
- RANK()
- DENSE_RANK()
- LEAD()
- LAG()
- SUM() OVER()
- AVG() OVER()
- FIRST_VALUE()
- LAST_VALUE()

### SQL practice questions

1. Find the second-highest salary.
2. Find the Nth highest salary.
3. Find duplicate email addresses.
4. Delete duplicate records while retaining one.
5. Find employees without a department.
6. Find departments with more than five employees.
7. Calculate department-wise average salary.
8. Find employees earning more than their manager.
9. Find the top three salaries per department.
10. Calculate running totals.
11. Calculate monthly revenue.
12. Find customers who never placed an order.
13. Find consecutive login dates.
14. Calculate month-over-month growth.
15. Find the latest transaction for every customer.
16. Find products with zero sales.
17. Calculate cumulative revenue.
18. Find the median salary.
19. Find overlapping reservations.
20. Calculate customer retention.

---

# Module 3 — Operating Systems

## 1. Process management

Learn:

- Program and process
- Process Control Block
- Process states
- Context switching
- Inter-process communication
- Parent and child processes
- Zombie and orphan processes

### Process lifecycle

```mermaid
flowchart TD
    A["New"] --> B["Ready"]
    B --> C["Running"]
    C --> D["Waiting"]
    D --> B
    C --> B
    C --> E["Terminated"]
```

## 2. CPU scheduling

| Algorithm | Working principle |
|---|---|
| FCFS | First arriving process executes first |
| SJF | Shortest available job executes first |
| SRTF | Process with shortest remaining time runs |
| Round Robin | Each process receives a time quantum |
| Priority Scheduling | Process selected according to priority |
| Multilevel Queue | Processes divided into separate queues |

### Important formulas

\[
Turnaround\ Time = Completion\ Time - Arrival\ Time
\]

\[
Waiting\ Time = Turnaround\ Time - Burst\ Time
\]

\[
Response\ Time = First\ Execution\ Time - Arrival\ Time
\]

The waiting-time formula assumes the standard scheduling problems with a single CPU burst and no separate I/O time.

## 3. Deadlock

A deadlock occurs when processes or threads wait indefinitely for resources held by one another.

### Four necessary conditions

1. Mutual exclusion
2. Hold and wait
3. No preemption
4. Circular wait

### Solutions to study

- Deadlock prevention
- Deadlock avoidance
- Banker's algorithm
- Deadlock detection
- Resource recovery
- Consistent lock ordering

## 4. Memory management

- Paging
- Segmentation
- Page table
- Page fault
- Virtual memory
- Demand paging
- Thrashing
- Internal fragmentation
- External fragmentation
- Translation Lookaside Buffer
- FIFO page replacement
- LRU page replacement
- Optimal page replacement

### Interview questions

- What is context switching?
- What is a semaphore?
- What is a mutex?
- What is starvation?
- What is aging?
- What is virtual memory?
- What happens during a page fault?
- What is a critical section?
- Explain deadlock and starvation.
- Explain user mode and kernel mode.

---

# Module 4 — Computer Networks

## 1. OSI model

| Layer | Name | Responsibility |
|---:|---|---|
| 7 | Application | Application-level network services |
| 6 | Presentation | Data representation and encoding |
| 5 | Session | Session management |
| 4 | Transport | End-to-end transport |
| 3 | Network | Routing and IP addressing |
| 2 | Data Link | Frames and local delivery |
| 1 | Physical | Transmission of bits |

## 2. TCP/IP model

- Application layer
- Transport layer
- Internet layer
- Network access layer

## 3. TCP vs UDP

| TCP | UDP |
|---|---|
| Connection-oriented | Connectionless |
| Ordered byte stream | Independent datagrams |
| Built-in retransmission | No built-in retransmission |
| Congestion control | Application must manage suitable behaviour |
| TCP-based HTTP, file transfer | DNS queries, real-time applications |

## 4. TCP three-way handshake

```mermaid
sequenceDiagram
    participant C as Client
    participant S as Server
    C->>S: SYN
    S->>C: SYN ACK
    C->>S: ACK
```

## 5. HTTP and HTTPS

| HTTP | HTTPS |
|---|---|
| Plain HTTP transport | HTTP protected by TLS |
| Default port 80 | Default port 443 |
| No built-in transport encryption | Encrypted transport |
| No built-in server identity verification | Certificate-based server authentication |

## 6. DNS

DNS translates domain names into network addressing information.

### What happens when you enter a website URL?

1. Browser processes the URL.
2. DNS resolves the domain when needed.
3. A network connection is established.
4. HTTPS security negotiation occurs when required.
5. Browser sends an HTTP request.
6. Server processes the request.
7. Server returns a response.
8. Browser renders the content.

### Additional topics

- IPv4 and IPv6
- MAC address
- IP address
- Subnetting
- Router and switch
- DHCP
- ARP
- NAT
- Proxy server
- Reverse proxy
- Cookies and sessions
- WebSocket
- REST APIs
- API gateway
- HTTP caching

---

# Module 5 — Software Engineering

## 1. Software Development Life Cycle

### SDLC phases

1. Requirement gathering
2. Feasibility analysis
3. Planning
4. System design
5. Development
6. Testing
7. Deployment
8. Maintenance

## 2. Development models

- Waterfall
- Agile
- Spiral
- Iterative
- Incremental
- V-Model
- Prototyping

## 3. Agile and Scrum

### Scrum accountabilities

- Product Owner
- Scrum Master
- Developers

### Scrum events

- Sprint
- Sprint Planning
- Daily Scrum
- Sprint Review
- Sprint Retrospective

### Scrum artifacts

- Product Backlog
- Sprint Backlog
- Increment

## 4. Software testing

Since you already have practical QA experience with SAInt CRM, connect these topics with your actual testing scenarios.

| Testing type | Practical example |
|---|---|
| Functional testing | Verify duplicate property warning |
| Regression testing | Check existing property creation after an update |
| Integration testing | Verify OurTradie property synchronization |
| Security testing | Verify protected client access restrictions |
| API testing | Validate API responses using Postman |
| Negative testing | Submit invalid property information |
| Boundary testing | Check registration at maximum capacity |
| End-to-end testing | Verify weekly summary generation and email delivery |
| UAT | Confirm business requirements with stakeholders |

### Additional topics

- STLC
- Test plan
- Test scenarios
- Test cases
- Defect lifecycle
- Severity and priority
- Smoke testing
- Sanity testing
- Black-box testing
- White-box testing
- Equivalence partitioning
- Boundary value analysis
- Test automation
- CI/CD

---

# Module 6 — System Design

## 1. Scalability

Scalability is the ability of a system to handle increased workload.

| Vertical scaling | Horizontal scaling |
|---|---|
| Increase resources of one machine | Add more machines |
| More CPU and RAM | More application instances |
| Simpler infrastructure | Requires distributed coordination |

## 2. Load balancing

A load balancer distributes incoming requests across application servers.

### Algorithms

- Round Robin
- Weighted Round Robin
- Least Connections
- IP Hash
- Consistent Hashing

## 3. Caching

Frequently requested data is stored in a faster storage layer.

### Topics

- Redis
- Cache-aside
- Write-through
- Write-behind
- TTL
- LRU eviction
- LFU eviction
- Cache invalidation
- Cache stampede
- Distributed caching

## 4. Database design

Learn:

- SQL vs NoSQL
- Schema design
- Indexing
- Replication
- Partitioning
- Sharding
- Read replicas
- Consistency models
- CAP theorem
- Database transactions

## 5. Example scalable backend architecture

```mermaid
flowchart TD
    A["Web and Mobile Clients"] --> B["Load Balancer"]
    B --> C["Application Server 1"]
    B --> D["Application Server 2"]
    C --> E["Redis Cache"]
    D --> E
    C --> F["Primary Database"]
    D --> F
    F --> G["Read Replica"]
    C --> H["Message Queue"]
    D --> H
    H --> I["Background Worker"]
    I --> J["Email Service"]
```

## 6. Advanced system design topics

- Microservices
- Monolithic architecture
- API gateway
- Message queues
- Kafka
- RabbitMQ
- Rate limiting
- CDN
- Event-driven architecture
- Event sourcing
- CQRS
- Circuit breaker
- Distributed transactions
- Idempotency
- Monitoring and observability

### System design practice questions

1. Design a URL shortener.
2. Design a chat application.
3. Design a notification system.
4. Design a ticket booking system.
5. Design a file storage system.
6. Design a food delivery application.
7. Design an e-commerce platform.
8. Design a rate limiter.
9. Design a video streaming platform.
10. Design an event registration platform.

---

# Module 7 — Low-Level Design

## 1. SOLID principles

| Principle | Meaning |
|---|---|
| S — Single Responsibility | A class should have one primary reason to change |
| O — Open/Closed | Extend behaviour while minimizing modifications to existing code |
| L — Liskov Substitution | Subtypes should satisfy the expectations of their base types |
| I — Interface Segregation | Clients should depend only on operations they need |
| D — Dependency Inversion | High-level logic should depend on abstractions |

## 2. Design patterns

### Creational patterns

- Singleton
- Factory Method
- Abstract Factory
- Builder
- Prototype

### Structural patterns

- Adapter
- Decorator
- Facade
- Proxy
- Composite
- Bridge
- Flyweight

### Behavioural patterns

- Strategy
- Observer
- Command
- State
- Iterator
- Template Method
- Chain of Responsibility
- Mediator

## 3. UML diagrams

- Class diagram
- Sequence diagram
- Activity diagram
- Use case diagram
- State diagram
- Component diagram

## 4. Example — Library management system

```mermaid
classDiagram
    class Book {
        Long id
        String title
        String author
    }
    class BookCopy {
        Long copyId
        boolean available
    }
    class Member {
        Long id
        String name
        borrowBook()
        returnBook()
    }
    class Loan {
        Long id
        LocalDate issueDate
        LocalDate dueDate
    }
    Book "1" --> "*" BookCopy
    Member "1" --> "*" Loan
    BookCopy "1" --> "*" Loan
```

### LLD practice questions

- Parking lot
- Elevator system
- ATM
- Vending machine
- Chess game
- Snake and ladder
- Tic-tac-toe
- Library management
- Online shopping cart
- Hotel booking
- Split expense application
- Movie ticket booking
- Logging framework
- Cache implementation
- Meeting room booking

---

# Module 8 — Aptitude

## A. Quantitative aptitude

### Number system

- Natural numbers
- Integers
- Prime numbers
- Divisibility rules
- HCF and LCM
- Remainders
- Unit digit
- Factors
- Factorials
- Trailing zeroes
- Surds and indices
- Simplification

### Arithmetic

- Percentage
- Profit and loss
- Discount
- Ratio and proportion
- Average
- Partnership
- Mixture and allegation
- Simple interest
- Compound interest
- Time and work
- Pipes and cisterns
- Time, speed and distance
- Trains
- Boats and streams
- Problems on ages

### Advanced aptitude

- Permutation and combination
- Probability
- Algebra
- Quadratic equations
- Linear equations
- Logarithms
- Sequences and series
- Geometry
- Mensuration
- Trigonometry
- Set theory
- Data interpretation
- Data sufficiency

### Important formulas

| Topic | Formula |
|---|---|
| Percentage | \(\frac{Part}{Total}\times100\) |
| Profit | \(SP-CP\) |
| Loss | \(CP-SP\) |
| Simple interest | \(\frac{PRT}{100}\) |
| Average | \(\frac{Sum}{Count}\) |
| Speed | \(\frac{Distance}{Time}\) |
| Probability for equally likely outcomes | \(\frac{Favourable}{Total}\) |
| Permutation | \(\frac{n!}{(n-r)!}\) |
| Combination | \(\frac{n!}{r!(n-r)!}\) |

## B. Logical reasoning

- Number series
- Alphabet series
- Coding and decoding
- Blood relations
- Direction sense
- Seating arrangement
- Syllogism
- Statement and conclusion
- Statement and assumption
- Cause and effect
- Logical puzzles
- Ranking and ordering
- Calendar
- Clock
- Cubes and dice
- Venn diagrams
- Analogy
- Odd one out
- Data sufficiency
- Input-output reasoning
- Critical reasoning

## C. Verbal ability

- Reading comprehension
- Synonyms
- Antonyms
- Sentence correction
- Error spotting
- Sentence completion
- Fill in the blanks
- Para jumbles
- Articles
- Prepositions
- Tenses
- Subject-verb agreement
- Active and passive voice
- Direct and indirect speech
- Idioms and phrases
- Vocabulary
- Cloze tests
- One-word substitution
- Email writing
- Essay writing
- Communication skills

---

# PART 6 — Company-Wise Coding Preparation

The following are recommended company-wise practice sets for off-campus preparation. They are representative exercises, not verified previous-year papers or guaranteed questions from upcoming recruitment assessments.

## Module 1 — TCS NQT Coding Preparation

### Focus areas

- Basic Java
- Number-based problems
- Arrays
- Strings
- Mathematical logic
- Simulation
- Pseudocode

### Practice questions

1. Reverse a number.
2. Check Armstrong number.
3. Find prime numbers within a range.
4. Find the second-largest array element.
5. Find the missing number — LC 268.
6. Move Zeroes — LC 283.
7. Calculate character frequencies.
8. Find the GCD and LCM.
9. Rotate Array — LC 189.
10. Maximum Subarray — LC 53.

---

## Module 2 — Infosys Coding Preparation

### Focus areas

- Recursion
- Dynamic programming
- Greedy algorithms
- Arrays
- Strings
- Graphs

### Practice questions

1. Two Sum — LC 1.
2. House Robber — LC 198.
3. Coin Change — LC 322.
4. Longest Increasing Subsequence — LC 300.
5. Longest Common Subsequence — LC 1143.
6. Partition Equal Subset Sum — LC 416.
7. Jump Game — LC 55.
8. Number of Islands — LC 200.
9. Unique Paths — LC 62.
10. Edit Distance — LC 72.

---

## Module 3 — Wipro Coding Preparation

### Practice questions

1. Fibonacci series.
2. Factorial using recursion.
3. Check palindrome string.
4. Count vowels and consonants.
5. Remove duplicate characters.
6. Merge sorted arrays — LC 88.
7. Single Number — LC 136.
8. Valid Anagram — LC 242.
9. Reverse String — LC 344.
10. Find the sum of digits.

---

## Module 4 — Cognizant Coding Preparation

### Practice questions

1. Find the third-largest distinct number — LC 414.
2. Find duplicate array elements.
3. First Unique Character in a String — LC 387.
4. Valid Parentheses — LC 20.
5. Majority Element — LC 169.
6. Best Time to Buy and Sell Stock — LC 121.
7. Intersection of Two Arrays — LC 349.
8. Product of Array Except Self — LC 238.
9. Find the second-highest salary using SQL.
10. Find the highest-paid employee per department.

---

## Module 5 — Accenture Coding Preparation

### Practice questions

1. Difference between sums divisible and non-divisible by a number.
2. Find the product of the two smallest qualifying elements.
3. Validate a password against given rules.
4. Calculate carry operations during addition.
5. Reverse words in a sentence — LC 151.
6. Find leaders in an array.
7. Count special characters.
8. Convert decimal to binary.
9. Find maximum consecutive ones — LC 485.
10. Find the longest palindrome that can be formed — LC 409.

---

## Module 6 — Capgemini Coding Preparation

### Practice questions

1. Check perfect number.
2. Generate Pascal's triangle — LC 118.
3. Find array frequency.
4. Find common array elements.
5. Remove Duplicates from Sorted Array — LC 26.
6. Binary Search — LC 704.
7. Valid Palindrome — LC 125.
8. Find the first repeating character.
9. Trace recursive pseudocode.
10. Predict nested loop output.

---

## Module 7 — HCLTech Coding Preparation

### Practice questions

1. Check an Armstrong number.
2. Reverse an array.
3. Find the largest and smallest numbers.
4. Count words in a sentence.
5. Implement bubble sort.
6. Implement insertion sort.
7. Find the missing array element.
8. Reverse Linked List — LC 206.
9. Linked List Cycle — LC 141.
10. Implement stack using queues — LC 225.

---

## Module 8 — LTIMindtree Coding Preparation

### Practice questions

1. Find the longest word in a sentence.
2. Find equilibrium index — LC 724.
3. Sort Colors — LC 75.
4. Check string rotation — LC 796.
5. Find duplicate elements.
6. Find pairs with a given sum.
7. Merge Two Sorted Lists — LC 21.
8. Maximum Average Subarray I — LC 643.
9. Group Anagrams — LC 49.
10. Find employee counts by department using SQL.

---

## Module 9 — Deloitte Coding Preparation

### Practice questions

1. Implement employee salary calculations.
2. Find duplicate transactions.
3. Validate balanced parentheses.
4. Find the first non-repeating character.
5. Implement an employee sorting comparator.
6. Find the second-largest distinct number.
7. Group transactions by customer.
8. Calculate department-wise average salary.
9. Find monthly sales using SQL.
10. Design a basic banking application using OOP.

---

## Module 10 — Zoho Coding Preparation

### Focus areas

- String manipulation
- Matrix problems
- Recursion
- Logical problem-solving
- Object-oriented application development

### Practice questions

1. String compression — LC 443.
2. Spiral Matrix — LC 54.
3. Rotate Image — LC 48.
4. Set Matrix Zeroes — LC 73.
5. Generate Parentheses — LC 22.
6. Word Search — LC 79.
7. Implement a custom calculator.
8. Design a railway reservation system.
9. Design a taxi booking system.
10. Design an inventory management application.

---

## Module 11 — Amazon Coding Preparation

### Practice questions

1. Two Sum — LC 1.
2. Subarray Sum Equals K — LC 560.
3. Top K Frequent Elements — LC 347.
4. Merge Intervals — LC 56.
5. LRU Cache — LC 146.
6. Number of Islands — LC 200.
7. Rotting Oranges — LC 994.
8. Binary Tree Level Order Traversal — LC 102.
9. Kth Largest Element in an Array — LC 215.
10. Trapping Rain Water — LC 42.
11. Word Ladder — LC 127.
12. Course Schedule — LC 207.
13. Minimum Window Substring — LC 76.
14. Merge K Sorted Lists — LC 23.
15. Design a parking lot.

---

## Module 12 — Microsoft Coding Preparation

### Practice questions

1. Add Two Numbers — LC 2.
2. Longest Substring Without Repeating Characters — LC 3.
3. Reverse Nodes in K-Group — LC 25.
4. Search in Rotated Sorted Array — LC 33.
5. Validate Binary Search Tree — LC 98.
6. Lowest Common Ancestor of a Binary Tree — LC 236.
7. Binary Tree Maximum Path Sum — LC 124.
8. Clone Graph — LC 133.
9. Word Search II — LC 212.
10. Median of Two Sorted Arrays — LC 4.
11. Longest Palindromic Substring — LC 5.
12. Serialize and Deserialize Binary Tree — LC 297.
13. Design a file system.
14. Design an elevator system.
15. Design a cache.

---

## Module 13 — Adobe Coding Preparation

### Practice questions

1. Next Permutation — LC 31.
2. Maximum Product Subarray — LC 152.
3. Longest Consecutive Sequence — LC 128.
4. 3Sum — LC 15.
5. Container With Most Water — LC 11.
6. Sliding Window Maximum — LC 239.
7. Largest Rectangle in Histogram — LC 84.
8. Permutations — LC 46.
9. Combination Sum — LC 39.
10. Longest Common Subsequence — LC 1143.
11. Min Stack — LC 155.
12. Decode String — LC 394.
13. Fractional Knapsack.
14. Implement a Trie — LC 208.
15. Design a text editor.

---

## Module 14 — Oracle Coding Preparation

### Practice questions

1. Implement HashMap — LC 706.
2. Implement HashSet — LC 705.
3. Implement an LRU Cache — LC 146.
4. Find a Linked List Cycle — LC 141.
5. Reverse Linked List II — LC 92.
6. Validate Binary Search Tree — LC 98.
7. Kth Smallest Element in a BST — LC 230.
8. Implement a thread-safe Singleton.
9. Implement producer-consumer.
10. Find the Nth highest salary.
11. Find duplicate database records.
12. Write a transaction-based account transfer.
13. Find the top three salaries per department.
14. Design a database connection pool.
15. Design a library management system.

---

# PART 7 — Recommended Practice Targets

## 1. Overall practice target

| Category | Target |
|---|---:|
| Core Java programming | 100 |
| DSA easy questions | 150 |
| DSA medium questions | 250 |
| DSA hard questions | 100 |
| Java interview questions | 150 |
| SQL coding questions | 100 |
| Company-specific questions | 100 |
| **Total** | **950** |

These are suggested targets. You can adjust the numbers based on your preparation level.

## 2. Core Java — 100 programming questions

| Topic | Questions |
|---|---:|
| Number-based programming | 20 |
| Pattern programming | 15 |
| Arrays | 10 |
| Strings | 10 |
| Methods and recursion | 5 |
| OOP | 10 |
| Exception handling | 5 |
| Collections | 10 |
| Stream API | 5 |
| Multithreading | 5 |
| File handling | 5 |
| **Total** | **100** |

## 3. DSA — 500 questions

| Topic | Easy | Medium | Hard | Total |
|---|---:|---:|---:|---:|
| Arrays | 20 | 25 | 5 | 50 |
| Strings | 15 | 20 | 5 | 40 |
| Sorting | 8 | 7 | 2 | 17 |
| Binary search | 10 | 18 | 7 | 35 |
| Hashing | 12 | 12 | 3 | 27 |
| Two pointers | 8 | 12 | 4 | 24 |
| Sliding window | 6 | 14 | 5 | 25 |
| Prefix sum | 5 | 9 | 3 | 17 |
| Linked lists | 10 | 14 | 5 | 29 |
| Stack and queue | 10 | 15 | 6 | 31 |
| Recursion and backtracking | 5 | 15 | 6 | 26 |
| Trees and BST | 15 | 25 | 10 | 50 |
| Heap and priority queue | 5 | 10 | 5 | 20 |
| Graphs | 7 | 20 | 12 | 39 |
| Dynamic programming | 6 | 22 | 15 | 43 |
| Greedy algorithms | 4 | 7 | 3 | 14 |
| Bit manipulation | 4 | 5 | 4 | 13 |
| **Total** | **150** | **250** | **100** | **500** |

## 4. Java interview — 150 questions

| Topic | Questions |
|---|---:|
| Java fundamentals | 15 |
| OOP | 20 |
| Strings | 10 |
| Collections | 20 |
| Exception handling | 10 |
| Multithreading | 15 |
| Java 8 and modern Java | 15 |
| JVM and memory management | 10 |
| JDBC | 10 |
| Spring Boot | 15 |
| Output and debugging | 10 |
| **Total** | **150** |

## 5. SQL — 100 questions

| Topic | Questions |
|---|---:|
| Basic SQL and filtering | 10 |
| CRUD operations | 10 |
| Aggregate functions | 10 |
| GROUP BY and HAVING | 10 |
| Joins | 15 |
| Subqueries | 10 |
| CTEs | 10 |
| Window functions | 15 |
| Indexing and optimization | 5 |
| Transactions | 5 |
| **Total** | **100** |

## 6. Company-specific — 100 questions

| Company | Target |
|---|---:|
| TCS | 10 |
| Infosys | 10 |
| Wipro | 5 |
| Cognizant | 8 |
| Accenture | 8 |
| Capgemini | 5 |
| HCLTech | 5 |
| LTIMindtree | 5 |
| Deloitte | 5 |
| Zoho | 9 |
| Amazon | 10 |
| Microsoft | 8 |
| Adobe | 6 |
| Oracle | 6 |
| **Total** | **100** |

Some company practice sets overlap with DSA questions. Track repeat attempts separately if you want to measure the number of unique problems solved.

---

# PART 8 — How to Practise Each DSA Question

Follow this structure for every LeetCode problem.

## Example — Two Sum (LeetCode 1)

### Step 1 — Understand the problem

Given an integer array and a target, return the indices of two different elements whose sum equals the target.

Assume exactly one valid answer exists.

### Step 2 — Understand input and output

Input

```java
int[] nums = {2, 7, 11, 15};

int target = 9;
```

Expected output

```text
[0, 1]
```

Because:

\[
nums[0]+nums[1]=2+7=9
\]

---

## Step 3 — Find the brute-force solution

Compare every possible pair.

```java
class Solution {

    public int[] twoSum(int[] nums, int target) {

        for (int i = 0; i < nums.length; i++) {

            for (int j = i + 1;
                 j < nums.length;
                 j++) {

                if (nums[i] + nums[j] == target) {

                    return new int[]{i, j};
                }
            }
        }

        return new int[]{};
    }
}
```

Time complexity — O(n²)

Space complexity — O(1)

---

## Step 4 — Find the optimal approach

Use a HashMap to store previously visited numbers and their indices.

The mathematical logic is:

\[
a+b=target
\]

Therefore:

\[
b=target-a
\]

If our current number is 7 and the target is 9:

\[
9-7=2
\]

We check whether 2 has already been visited.

---

## Step 5 — Write the optimized Java code

```java
import java.util.HashMap;
import java.util.Map;

class Solution {

    public int[] twoSum(int[] nums, int target) {

        // Store previously visited numbers
        // Key = number
        // Value = index
        Map<Integer, Integer> map = new HashMap<>();

        // Traverse the array
        for (int i = 0; i < nums.length; i++) {

            // Calculate the required partner
            int complement = target - nums[i];

            // Check whether partner already exists
            if (map.containsKey(complement)) {

                // Return previous and current indices
                return new int[]{
                    map.get(complement),
                    i
                };
            }

            // Store current number and index
            map.put(nums[i], i);
        }

        // Fallback if no valid pair exists
        return new int[]{};
    }
}
```

---

## Step 6 — Understand the code line by line

### Create HashMap

```java
Map<Integer, Integer> map = new HashMap<>();
```

Stores the number and its corresponding index.

### Traverse the array

```java
for (int i = 0; i < nums.length; i++)
```

Visits every element until a valid pair is found.

### Calculate complement

```java
int complement = target - nums[i];
```

Finds the number required to complete the target sum.

### Check the HashMap

```java
if (map.containsKey(complement))
```

Checks whether the required number appeared earlier.

### Return indices

```java
return new int[]{map.get(complement), i};
```

Returns the previous matching index and the current index.

### Store the current element

```java
map.put(nums[i], i);
```

Makes the current element available for future comparisons.

Checking before insertion prevents using the same array index twice.

---

## Step 7 — Perform a dry run

Input

```text
nums = [2, 7, 11, 15]
target = 9
```

| i | Current number | Complement | Map before check | Found? | Action |
|---:|---:|---:|---|---|---|
| 0 | 2 | 7 | `{}` | No | Store `{2=0}` |
| 1 | 7 | 2 | `{2=0}` | Yes | Return `[0,1]` |

Final output

```text
[0, 1]
```

---

## Step 8 — Calculate time and space complexity

| Approach | Time | Auxiliary space |
|---|---:|---:|
| Brute force | O(n²) | O(1) |
| HashMap | O(n) average | O(n) |

The optimized approach uses additional memory to reduce repeated comparisons.

---

## Step 9 — Test edge cases

| Test case | Input | Target | Expected |
|---|---|---:|---|
| Normal input | `[2,7,11,15]` | 9 | `[0,1]` |
| Duplicate values | `[3,3]` | 6 | `[0,1]` |
| Negative values | `[-3,4,3,90]` | 0 | `[0,2]` |
| Zero values | `[0,4,3,0]` | 0 | `[0,3]` |
| Last two elements | `[3,2,4]` | 6 | `[1,2]` |
| No solution, outside original guarantee | `[1,2,3]` | 10 | `[]` |

---

## Step 10 — Solve independently

After understanding the solution:

- Close the existing solution.
- Open a blank Java editor.
- Explain the approach aloud.
- Write the complete solution independently.
- Test with different inputs.
- Calculate the complexity.
- Explain why the algorithm works.
- Attempt a related problem.

### Related LeetCode problems

- Two Sum II — LC 167
- 3Sum — LC 15
- 4Sum — LC 18
- Two Sum IV — LC 653
- Subarray Sum Equals K — LC 560
- Count Number of Pairs With Absolute Difference K — LC 2006

---

# PART 9 — Final Preparation Priority

Follow this learning order without a day-wise or month-wise schedule.

| Priority | Module | Expected outcome |
|---:|---|---|
| 1 | Core Java | Write Java programs independently |
| 2 | OOP | Design reusable classes and objects |
| 3 | Collections | Select appropriate data structures |
| 4 | Algorithm fundamentals | Calculate complexity |
| 5 | Arrays | Solve basic and intermediate problems |
| 6 | Strings | Handle character-based problems |
| 7 | Sorting | Understand ordering algorithms |
| 8 | Binary search | Optimize search problems |
| 9 | Hashing | Solve frequency and lookup problems |
| 10 | Two pointers | Optimize pair-based problems |
| 11 | Sliding window | Solve contiguous range problems |
| 12 | Prefix sum | Solve cumulative range problems |
| 13 | Linked lists | Master reference manipulation |
| 14 | Stack and queue | Solve ordering and processing problems |
| 15 | Recursion and backtracking | Explore solution spaces |
| 16 | Trees and BST | Master hierarchical structures |
| 17 | Heap | Solve priority-based problems |
| 18 | Graphs | Master connectivity and traversal |
| 19 | Greedy algorithms | Identify suitable local decisions |
| 20 | Dynamic programming | Optimize overlapping subproblems |
| 21 | Advanced DSA | Solve complex coding problems |
| 22 | Java interviews | Explain Java concepts confidently |
| 23 | DBMS and SQL | Solve database interview questions |
| 24 | Operating systems | Understand execution and memory |
| 25 | Computer networks | Understand network communication |
| 26 | JDBC | Connect Java with relational databases |
| 27 | Spring Boot | Develop backend applications |
| 28 | Security and testing | Build protected and tested APIs |
| 29 | Low-level design | Design maintainable applications |
| 30 | System design | Understand scalable architecture |
| 31 | Company-specific preparation | Practise targeted assessments |
| 32 | Mock interviews | Evaluate placement readiness |

Practise aptitude, logical reasoning, verbal ability and SQL alongside your Java and DSA preparation.

---

# Final Learning Completion Checklist

For every Java topic:

- [ ] Understand the definition.
- [ ] Understand why it is required.
- [ ] Understand internal working.
- [ ] Learn syntax.
- [ ] Write practical examples.
- [ ] Understand advantages and disadvantages.
- [ ] Learn real-world applications.
- [ ] Practise interview questions.
- [ ] Practise output-based questions.
- [ ] Explain the topic independently.

For every DSA problem:

- [ ] Understand the problem.
- [ ] Understand constraints.
- [ ] Identify the problem-solving pattern.
- [ ] Write the brute-force solution.
- [ ] Develop an optimized solution.
- [ ] Write commented Java code.
- [ ] Understand every important line.
- [ ] Perform a complete dry run.
- [ ] Calculate time complexity.
- [ ] Calculate space complexity.
- [ ] Test edge cases.
- [ ] Solve independently.
- [ ] Complete related problems.
- [ ] Revisit questions you previously struggled with.

**Your final preparation goal is to become capable of solving unfamiliar coding problems, explaining Java internals, developing complete Spring Boot applications and confidently handling off-campus technical interviews.**
