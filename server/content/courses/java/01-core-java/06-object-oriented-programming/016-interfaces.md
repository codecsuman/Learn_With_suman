---
{
  "schemaVersion": 1,
  "id": "java-core-java-object-oriented-programming-interfaces",
  "slug": "interfaces",
  "title": "16. Interfaces",
  "order": 16,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Object-Oriented Programming"
  ],
  "role": "lesson",
  "topicGroup": "Object-Oriented Programming",
  "difficulty": "intermediate"
}
---
## 16. Interfaces

### 16.1 What is an Interface?

An interface defines a contract that implementing classes must follow.

It specifies operations that a class promises to provide.

#### Syntax

```java
interface InterfaceName {

    void methodName();
}
```

A class uses the `implements` keyword to implement an interface.

#### Example

```java
interface Payment {

    void pay(int amount);
}

class UPI implements Payment {

    @Override
    public void pay(int amount) {

        System.out.println("UPI Payment: " + amount);
    }
}

class Card implements Payment {

    @Override
    public void pay(int amount) {

        System.out.println("Card Payment: " + amount);
    }
}

public class Main {

    public static void main(String[] args) {

        Payment payment = new UPI();

        payment.pay(500);

        payment = new Card();

        payment.pay(1000);
    }
}
```

#### Output

```text
UPI Payment: 500
Card Payment: 1000
```

### 16.2 Interface variables

Interface fields are implicitly `public static final`.

```java
interface Constants {

    int MAX_USERS = 100;
}
```

Equivalent declaration:

```java
interface Constants {

    public static final int MAX_USERS = 100;
}
```

### 16.3 Default methods

Default methods allow interfaces to provide method implementations.

Introduced in Java 8.

```java
interface Vehicle {

    void start();

    default void stop() {

        System.out.println("Vehicle stopped");
    }
}

class Car implements Vehicle {

    @Override
    public void start() {

        System.out.println("Car started");
    }
}
```

### 16.4 Static methods in interfaces

```java
interface Calculator {

    static int add(int a, int b) {

        return a + b;
    }
}
```

```java
System.out.println(Calculator.add(10, 20));
```

#### Output

```text
30
```

### 16.5 Private methods in interfaces

Introduced in Java 9.

```java
interface Notification {

    private void log() {

        System.out.println("Logging notification");
    }

    default void send() {

        log();

        System.out.println("Notification sent");
    }
}
```

Private methods help reuse internal interface implementation logic.

### 16.6 Multiple interface implementation

```java
interface Printable {

    void print();
}

interface Scannable {

    void scan();
}

class Printer implements Printable, Scannable {

    public void print() {

        System.out.println("Printing document");
    }

    public void scan() {

        System.out.println("Scanning document");
    }
}
```

### 16.7 Types of interfaces

| Type | Description | Example |
|---|---|---|
| Normal interface | General-purpose contract | `List` |
| Functional interface | One abstract method contract | `Runnable` |
| Marker interface | Provides type-based metadata | `Serializable` |
| Nested interface | Declared inside another type | `Map.Entry` |

#### Functional interface

```java
@FunctionalInterface
interface Calculator {

    int calculate(int a, int b);
}
```

```java
Calculator addition = (a, b) -> a + b;

System.out.println(addition.calculate(10, 20));
```

#### Output

```text
30
```

### 16.8 Abstract Class vs Interface

| Feature | Abstract class | Interface |
|---|---|---|
| Keyword | `abstract class` | `interface` |
| Relationship | `extends` | `implements` |
| Constructor | Yes | No |
| Instance variables | Yes | No |
| Constants | Yes | Yes |
| Abstract methods | Yes | Yes |
| Implemented methods | Yes | Default, static and private methods |
| Multiple inheritance | One direct superclass | Multiple interfaces |
| Access modifiers | All applicable modifiers | Public and private methods |
| Main use | Shared state and implementation | Common contract |

#### When should we use an abstract class?

Use an abstract class when related classes share common data, initialization logic and behaviour.

Examples:

- Employee
- Vehicle
- BankAccount
- Shape

#### When should we use an interface?

Use an interface when different classes should support a common capability.

Examples:

- Payable
- Printable
- Runnable
- Comparable
- Serializable
