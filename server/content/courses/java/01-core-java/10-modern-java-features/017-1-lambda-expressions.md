---
{
  "schemaVersion": 1,
  "id": "java-core-java-modern-java-features-1-lambda-expressions",
  "slug": "1-lambda-expressions",
  "title": "10.1 Lambda Expressions",
  "order": 17,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Modern Java"
  ],
  "role": "lesson",
  "topicGroup": "Modern Java Features",
  "difficulty": "beginner"
}
---
## 10.1 Lambda Expressions

Modern Java features help developers write cleaner, shorter, more maintainable and efficient code. These concepts are particularly important for Java backend development, Spring Boot, enterprise applications and technical interviews.

For these modules, use **Java 21 or later** so that you can practice all the features covered, including virtual threads.

### Java feature version overview

| Feature | Introduced as a standard feature |
|---|---|
| Lambda expressions | Java 8 |
| Functional interfaces annotation | Java 8 |
| Stream API | Java 8 |
| Optional | Java 8 |
| Method references | Java 8 |
| Date and Time API | Java 8 |
| Default interface methods | Java 8 |
| CompletableFuture | Java 8 |
| Switch expressions | Java 14 |
| Records | Java 16 |
| Sealed classes | Java 17 |
| Virtual threads | Java 21 |

### What is a Lambda Expression?

A lambda expression is a short way of implementing the single abstract method of a functional interface.

It allows us to pass behavior as an argument, store behavior in variables and process collections more easily.

### Syntax

```java
(parameters) -> expression
```

Or

```java
(parameters) -> {
    // Multiple statements
    return result;
};
```

### Traditional approach

```java
interface Calculator {
    int add(int a, int b);
}

public class Main {
    public static void main(String[] args) {

        Calculator calculator = new Calculator() {
            @Override
            public int add(int a, int b) {
                return a + b;
            }
        };

        System.out.println(calculator.add(10, 20));
    }
}
```

**Output**

```text
30
```

### Using a Lambda Expression

```java
interface Calculator {
    int add(int a, int b);
}

public class Main {
    public static void main(String[] args) {

        Calculator calculator = (a, b) -> a + b;

        System.out.println(calculator.add(10, 20));
    }
}
```

**Output**

```text
30
```

### Code explanation

```java
Calculator calculator = (a, b) -> a + b;
```

| Part | Meaning |
|---|---|
| `Calculator` | Functional interface |
| `calculator` | Reference variable |
| `(a, b)` | Input parameters |
| `->` | Lambda operator |
| `a + b` | Expression whose result is returned |

Java understands that `a` and `b` are integers from the method declared inside the interface.

### Types of Lambda Expressions

#### 1. Without parameters

```java
Runnable task = () -> System.out.println("Hello Java");

task.run();
```

#### 2. With one parameter

```java
Consumer<String> greet = name ->
    System.out.println("Hello " + name);

greet.accept("Suman");
```

#### 3. With multiple parameters

```java
BiFunction<Integer, Integer, Integer> multiply =
    (a, b) -> a * b;

System.out.println(multiply.apply(5, 4));
```

#### 4. With multiple statements

```java
Calculator calculator = (a, b) -> {
    int result = a + b;
    return result;
};
```

The examples using predefined functional interfaces require the following import.

```java
import java.util.function.*;
```

### Lambda with collections

```java
import java.util.*;

public class Main {
    public static void main(String[] args) {

        List<String> names = List.of(
            "Suman", "Rahul", "Amit"
        );

        names.forEach(name -> System.out.println(name));
    }
}
```

**Output**

```text
Suman
Rahul
Amit
```

### Important rules

- A lambda requires a functional interface as its target type.
- Parameter types can usually be inferred.
- A single expression does not require braces.
- Local variables captured by a lambda must be final or effectively final.
- A lambda uses the surrounding meaning of `this`.

### Interview question

**Can a lambda expression modify a local variable declared outside it?**

It cannot reassign a captured local variable.

```java
int count = 10;

Runnable task = () -> {
    // count++;   // Compilation error
};
```

However, it can modify the contents of a captured mutable object.
