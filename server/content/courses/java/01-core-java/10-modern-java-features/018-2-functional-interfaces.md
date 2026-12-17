---
{
  "schemaVersion": 1,
  "id": "java-core-java-modern-java-features-2-functional-interfaces",
  "slug": "2-functional-interfaces",
  "title": "10.2 Functional Interfaces",
  "order": 18,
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
## 10.2 Functional Interfaces

### What is a Functional Interface?

A functional interface contains exactly one abstract method, after accounting for inherited methods and methods corresponding to public methods of `Object`.

It can also contain multiple default, static and private methods.

### Example

```java
@FunctionalInterface
interface Greeting {

    void sayHello();

    default void welcome() {
        System.out.println("Welcome");
    }

    static void information() {
        System.out.println("Greeting Interface");
    }
}
```

### Implementation

```java
public class Main {
    public static void main(String[] args) {

        Greeting greeting = () ->
            System.out.println("Hello Java");

        greeting.sayHello();
        greeting.welcome();

        Greeting.information();
    }
}
```

**Output**

```text
Hello Java
Welcome
Greeting Interface
```

### Why use `@FunctionalInterface`?

It tells the compiler to verify that the interface satisfies the functional interface rules.

```java
@FunctionalInterface
interface Test {

    void display();

    // void show(); // Compilation error
}
```

The annotation is optional but recommended.

### Common functional interfaces

| Interface | Purpose |
|---|---|
| Runnable | Execute a task |
| Callable | Execute a task and return a result |
| Comparator | Compare two objects |
| Predicate | Check a condition |
| Consumer | Consume a value |
| Supplier | Supply a value |
| Function | Transform a value |
