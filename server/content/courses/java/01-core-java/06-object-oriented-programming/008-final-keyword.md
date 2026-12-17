---
{
  "schemaVersion": 1,
  "id": "java-core-java-object-oriented-programming-final-keyword",
  "slug": "final-keyword",
  "title": "8. `final` Keyword",
  "order": 8,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Object-Oriented Programming"
  ],
  "role": "lesson",
  "topicGroup": "Object-Oriented Programming",
  "difficulty": "beginner"
}
---
## 8. `final` Keyword

### 8.1 What is `final`?

The `final` keyword restricts reassignment, method overriding or inheritance, depending on where it is used.

| Usage | Purpose |
|---|---|
| Final variable | Prevents reassignment |
| Final method | Prevents overriding |
| Final class | Prevents inheritance |

### 8.2 Final variable

```java
public class Main {

    public static void main(String[] args) {

        final int MAX_MARKS = 100;

        System.out.println(MAX_MARKS);

        // MAX_MARKS = 200;
        // Compilation error
    }
}
```

### 8.3 Blank final variable

A final field can be initialized through a constructor.

```java
class Student {

    final int rollNumber;

    Student(int rollNumber) {

        this.rollNumber = rollNumber;
    }
}
```

Every successful construction path must assign the blank final field exactly once.

### 8.4 Final method

```java
class Parent {

    final void display() {

        System.out.println("Parent method");
    }
}

class Child extends Parent {

    // Overriding display() would cause
    // a compilation error.
}
```

### 8.5 Final class

```java
final class Vehicle {

    void start() {

        System.out.println("Vehicle started");
    }
}

// class Car extends Vehicle { }
// Compilation error
```

Common examples of final classes include `String`, `Integer` and `Double`.

### 8.6 Final reference variable

```java
public class Main {

    public static void main(String[] args) {

        final int[] numbers = {10, 20, 30};

        numbers[0] = 100;

        System.out.println(numbers[0]);

        // numbers = new int[]{1, 2};
        // Compilation error
    }
}
```

#### Output

```text
100
```

**Important interview concept:** A final reference cannot be reassigned. The referenced object's internal data may still be modified if it is mutable.

### 8.7 `static final` constants

```java
class Constants {

    static final double PI = 3.141592653589793;

    static final int MAX_USERS = 100;
}
```
