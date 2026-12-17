---
{
  "schemaVersion": 1,
  "id": "java-core-java-java-fundamentals-introduction-to-java",
  "slug": "introduction-to-java",
  "title": "Introduction to Java",
  "order": 1,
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
## 1. What is Java?

Java is a high-level, general-purpose, class-based, object-oriented programming language originally developed by James Gosling and his team at Sun Microsystems and released in 1995.

Java follows the principle of WORA — Write Once, Run Anywhere.

This means compiled Java bytecode can run on different operating systems that have a compatible JVM.

## 2. How does Java work?

```text
Java Source Code (Main.java)
            ↓
Java Compiler (javac)
            ↓
Java Bytecode (Main.class)
            ↓
           JVM
      ┌─────┼─────┐
   Windows Linux macOS
```

Java source code is compiled into bytecode, and the JVM executes that bytecode on the respective operating system.

## 3. Features of Java

| Feature | Explanation |
| --- | --- |
| Simple | Easy-to-understand syntax and automatic memory management. |
| Object-oriented | Uses classes and objects to organize programs. |
| Platform-independent | Bytecode runs on different platforms with a compatible JVM. |
| Secure | Provides bytecode verification, access control and other security mechanisms. |
| Robust | Supports exception handling, type checking and garbage collection. |
| Multithreaded | Supports multiple threads of execution. |
| Portable | Provides consistent primitive data type sizes and bytecode specifications. |
| High performance | Uses Just-In-Time (JIT) compilation to optimize execution. |
| Architecture-neutral | Bytecode is not tied to a particular processor architecture. |
| Dynamic | Supports loading classes at runtime. |

## 4. Where is Java used?

- Backend development using Spring Boot
- Enterprise applications
- Banking and financial applications
- Android application development
- Microservices
- Cloud-based applications
- Desktop applications
- Big data technologies
- Automation testing using Selenium and TestNG
- Data Structures and Algorithms
- Competitive programming

## 5. Your first Java program

```java
public class Main {

    public static void main(String[] args) {

        System.out.println("Hello World");

    }
}
```

**Output:**

```text
Hello World
```

## 6. Code explanation line by line

### public class Main

- `public` — allows the class to be accessible from other packages.
- `class` — keyword used to declare a class.
- `Main` — name of the class.

### public static void main(String[] args)

| Keyword | Meaning |
| --- | --- |
| `public` | Makes the method publicly accessible. |
| `static` | Allows the method to be called without creating an object. |
| `void` | The method does not return a value. |
| `main` | Standard entry-point method of the Java application. |
| `String[]` | Array of strings. |
| `args` | Stores command-line arguments. |

### System.out.println("Hello World");

- `System` — a predefined Java class.
- `out` — standard output stream.
- `println()` — prints a value followed by a new line.
- `"Hello World"` — string to be printed.
- `;` — terminates the statement.

## 7. Java vs C vs C++

| Feature | C | C++ | Java |
| --- | --- | --- | --- |
| Programming paradigm | Procedural | Multi-paradigm | Object-oriented, multi-paradigm |
| Typical execution | Native code | Native code | JVM bytecode |
| Memory management | Manual | Manual and RAII | Garbage collection |
| Pointer arithmetic | Yes | Yes | No |
| Multiple class inheritance | No classes | Yes | No |
| Exception handling | No built-in support | Yes | Yes |
| Platform-independent bytecode | No | No | Yes |

## 8. Basic Java coding practice

1. Print Hello World.
2. Print your name, age and city.
3. Print the following pattern:

```text
*
**
***
****
*****
```

4. Print the following using a single `println()` statement:

```text
Name: Suman
Language: Java
Goal: Software Developer
```

5. Understand the difference between:

```java
System.out.print("Java");
System.out.println("Java");
System.out.printf("%s", "Java");
```

## 9. Placement interview questions

1. What is Java?
2. Who developed Java?
3. Why is Java platform-independent?
4. What is Write Once, Run Anywhere?
5. What are the main features of Java?
6. Is Java a purely object-oriented programming language?
7. Why is Java considered robust?
8. Why does Java not support explicit pointer arithmetic?
9. What is bytecode?
10. Is Java compiled or interpreted?
11. Why is the traditional main method static?
12. What is the difference between Java and C++?
13. Is Java case-sensitive?
14. What is garbage collection?
15. What is JIT compilation?

## 10. Placement MCQ Practice

**Java Fundamentals Quiz**

### 1. Who originally developed Java?

- A. Dennis Ritchie
- B. James Gosling ✅
- C. Guido van Rossum
- D. Bjarne Stroustrup

**Answer:** B. James Gosling — Java was developed by James Gosling and his team at Sun Microsystems.

### 2. Why is Java platform-independent?

- A. It uses pointers
- B. It uses bytecode and JVM ✅
- C. It directly generates platform-specific machine code
- D. It does not require compilation

**Answer:** B. It uses bytecode and JVM — Java bytecode runs on compatible JVM implementations across platforms.

### 3. Is Java purely object-oriented?

- A. Yes
- B. No ✅

**Answer:** B. No — Java supports primitive data types, which are not objects.

### 4. What is the extension of a compiled Java class file?

- A. `.java`
- B. `.exe`
- C. `.class` ✅
- D. `.javac`

**Answer:** C. `.class` — The Java compiler normally generates `.class` files containing bytecode.

### 5. What manages unused object memory in Java?

- A. Scanner
- B. Garbage collector ✅
- C. Java editor
- D. Class loader

**Answer:** B. Garbage collector — The garbage collector reclaims memory occupied by unreachable objects.

### 6. Is Java case-sensitive?

- A. Yes ✅
- B. No

**Answer:** A. Yes — For example, `Main` and `main` are different identifiers.

### 7. What does WORA stand for?

- A. Write Once, Read Anywhere
- B. Write Once, Run Anywhere ✅
- C. Work Once, Run Always
- D. Write Only, Run Automatically

**Answer:** B. Write Once, Run Anywhere — WORA describes Java's platform portability.

**Score:** 7/7

## 11. History of Java

| Year | Development |
|---|---|
| 1991 | James Gosling and his team started the Green Project |
| 1991 | Java was initially called Oak |
| 1995 | Java was publicly introduced |
| 1996 | JDK 1.0 was released |
| 2010 | Oracle acquired Sun Microsystems |
| 2014 | Java 8 introduced Lambda Expressions and Stream API |
| 2017 | Java 9 introduced the Module System |
| 2021 | Java 17 LTS was released |
| 2023 | Java 21 LTS was released |
| 2025 | Java 25 LTS was released |

## 12. Java Editions

| Edition | Full form | Purpose |
|---|---|---|
| Java SE | Java Standard Edition | Core Java programming |
| Java EE | Java Enterprise Edition | Enterprise applications, now continued as Jakarta EE |
| Java ME | Java Micro Edition | Embedded and resource-constrained devices |

## 13. Types of Java Output Methods

### print()

```java
System.out.print("Hello");
System.out.print("Java");
```

Output

```text
HelloJava
```

### println()

```java
System.out.println("Hello");
System.out.println("Java");
```

Output

```text
Hello
Java
```

### printf()

```java
String name = "Suman";
int age = 22;

System.out.printf("Name = %s, Age = %d", name, age);
```

Output

```text
Name = Suman, Age = 22
```

### Format Specifiers

| Specifier | Purpose |
|---|---|
| `%d` | Integer |
| `%f` | Floating-point number |
| `%.2f` | Two decimal places |
| `%s` | String |
| `%c` | Character |
| `%b` | Boolean formatting |
| `%n` | Platform-specific newline |

## 14. Comments in Java

### Single-line comment

```java
// This is a single-line comment
```

### Multi-line comment

```java
/*
This is a
multi-line comment.
*/
```

### Documentation comment

```java
/**
 * This method adds two numbers.
 */
```

## 15. Java Naming Conventions

| Component | Convention | Example |
|---|---|---|
| Class | PascalCase | StudentDetails |
| Method | camelCase | calculateSalary() |
| Variable | camelCase | studentName |
| Constant | UPPER_SNAKE_CASE | MAX_VALUE |
| Package | lowercase | com.example |
| Interface | PascalCase | PaymentService |

## 16. Java Identifiers

Identifiers are names given to classes, methods, variables and other programming elements.

### Valid identifiers

```java
int age;
int studentAge;
int _count;
int $salary;
int number1;
```

### Invalid identifiers

```java
int 1number;
int student-name;
int class;
int my age;
int _;
```

### Rules

- Cannot start with a digit.
- Cannot contain spaces.
- Cannot use reserved keywords.
- Java identifiers are case-sensitive.
- Underscore and dollar signs are permitted within identifiers.
- A single underscore is reserved in modern Java.

> **Next topic:** JDK, JRE and JVM — detailed explanation, internal architecture, differences, practical examples and placement interview questions.
