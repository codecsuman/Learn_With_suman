---
{
  "schemaVersion": 1,
  "id": "java-core-java-methods-1-method-declaration-and-calling",
  "slug": "1-method-declaration-and-calling",
  "title": "5.1 Method Declaration and Calling",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Methods"
  ],
  "role": "lesson",
  "topicGroup": "Methods",
  "difficulty": "beginner"
}
---
## 5.1 Method Declaration and Calling

Methods are one of the most important concepts in Java. They are used extensively in object-oriented programming, DSA, backend development and placement coding interviews.

### Module syllabus

| No. | Topic | Importance |
|---|---|---|
| 5.1 | Method declaration and calling | ⭐⭐⭐⭐⭐ |
| 5.2 | Parameters and return types | ⭐⭐⭐⭐⭐ |
| 5.3 | Static and non-static methods | ⭐⭐⭐⭐⭐ |
| 5.4 | Method overloading | ⭐⭐⭐⭐⭐ |
| 5.5 | Pass by value | ⭐⭐⭐⭐⭐ |
| 5.6 | Variable arguments (Varargs) | ⭐⭐⭐⭐ |
| 5.7 | Recursion fundamentals | ⭐⭐⭐⭐⭐ |
| 5.8 | Practice programming questions | ⭐⭐⭐⭐⭐ |
| 5.9 | Interview questions and MCQs | ⭐⭐⭐⭐⭐ |

### 1. What is a method?

A method is a block of code that performs a specific task and executes when it is called.

We can write a method once and call it multiple times whenever required.

#### Real-life example

Consider a calculator application. It performs different operations.

- Addition
- Subtraction
- Multiplication
- Division

We can create a separate method for every operation.

```java
add();
subtract();
multiply();
divide();
```

Each method has its own responsibility.

### 2. Why do we need methods?

#### Without methods

```java
public class Main {
    public static void main(String[] args) {

        int a = 10;
        int b = 20;

        System.out.println(a + b);

        int c = 30;
        int d = 40;

        System.out.println(c + d);

        int e = 50;
        int f = 60;

        System.out.println(e + f);
    }
}
```

#### With methods

```java
public class Main {

    static void add(int a, int b) {
        System.out.println(a + b);
    }

    public static void main(String[] args) {

        add(10, 20);
        add(30, 40);
        add(50, 60);
    }
}
```

**Output**

```text
30
70
110
```

#### Advantages of methods

- Code reusability
- Reduced code duplication
- Better readability
- Easier debugging
- Easier maintenance
- Modular programming
- Easier unit testing
- Better code organization

---

### 3. Types of methods in Java

#### A. Predefined methods

Methods already provided by Java libraries.

```java
System.out.println("Hello");

Math.sqrt(25);

Math.max(10, 20);

Math.abs(-50);

"Java".length();
```

| Method | Purpose | Result |
|---|---|---|
| `Math.sqrt(25)` | Square root | 5.0 |
| `Math.max(10, 20)` | Maximum value | 20 |
| `Math.min(10, 20)` | Minimum value | 10 |
| `Math.abs(-50)` | Absolute value | 50 |
| `"Java".length()` | String length | 4 |
| `Math.pow(2, 3)` | Power | 8.0 |

#### B. User-defined methods

Methods created by programmers according to application requirements.

```java
static void greeting() {
    System.out.println("Welcome to Java");
}
```

---

### 4. Method declaration syntax

```java
accessModifier static returnType methodName(parameters) {
    // Method body
}
```

The access modifier and `static` keyword are optional.

#### Example

```java
public static int add(int a, int b) {
    int sum = a + b;
    return sum;
}
```

#### Explanation of every component

| Component | Meaning |
|---|---|
| `public` | Access modifier |
| `static` | Method belongs to the class |
| `int` | Return type |
| `add` | Method name |
| `int a, int b` | Parameters |
| `{ }` | Method body |
| `int sum = a + b` | Business logic |
| `return sum` | Returns the calculated result |

#### Access modifiers

| Modifier | Accessibility |
|---|---|
| `public` | Accessible wherever the containing class is accessible |
| `private` | Accessible within the enclosing top-level class and its nested classes |
| `protected` | Same package and subclasses, subject to access rules |
| Default (package-private) | Same package |

---

### 5. Method calling

Method calling means requesting Java to execute a particular method.

#### Complete program

```java
public class Main {

    // Method declaration
    static void greet() {
        System.out.println("Hello Suman");
    }

    public static void main(String[] args) {

        // Method calling
        greet();

        greet();

        greet();
    }
}
```

**Output**

```text
Hello Suman
Hello Suman
Hello Suman
```

#### Execution flow

```mermaid
flowchart TD
    A["Program starts"] --> B["main()"]
    B --> C["First greet() call"]
    C --> D["Print Hello Suman"]
    D --> E["Return to main()"]
    E --> F["Second greet() call"]
    F --> G["Print Hello Suman"]
    G --> H["Third greet() call"]
    H --> I["Print Hello Suman"]
    I --> J["Program ends"]
```

Whenever a method finishes execution, control returns to the calling method.

---

### 6. Method execution and stack memory

When a method is called, Java creates a stack frame for that method's execution.

A stack frame contains information such as local variables, parameters and information needed to resume the caller.

```java
public class Main {

    static void first() {
        System.out.println("First Start");

        second();

        System.out.println("First End");
    }

    static void second() {
        System.out.println("Second");
    }

    public static void main(String[] args) {

        System.out.println("Main Start");

        first();

        System.out.println("Main End");
    }
}
```

**Output**

```text
Main Start
First Start
Second
First End
Main End
```

#### Dry run

| Step | Operation | Active method stack, bottom to top |
|---|---|---|
| 1 | Start main | `main()` |
| 2 | Call first | `main(), first()` |
| 3 | Call second | `main(), first(), second()` |
| 4 | Finish second | `main(), first()` |
| 5 | Finish first | `main()` |
| 6 | Finish main | Empty |

The call stack follows **LIFO — Last In, First Out**.

This concept is extremely important for understanding recursion.
