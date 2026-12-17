---
{
  "schemaVersion": 1,
  "id": "java-core-java-object-oriented-programming-abstract-classes",
  "slug": "abstract-classes",
  "title": "15. Abstract Classes",
  "order": 15,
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
## 15. Abstract Classes

### 15.1 What is an Abstract Class?

A class declared using the `abstract` keyword is called an abstract class.

It can contain both abstract methods and implemented methods.

#### Syntax

```java
abstract class ClassName {

    abstract void methodName();

    void normalMethod() {

        // Implementation
    }
}
```

#### Complete example

```java
abstract class Vehicle {

    String brand;

    Vehicle(String brand) {

        this.brand = brand;
    }

    // Abstract method
    abstract void start();

    // Concrete method
    void displayBrand() {

        System.out.println("Brand: " + brand);
    }
}

class Car extends Vehicle {

    Car(String brand) {

        super(brand);
    }

    @Override
    void start() {

        System.out.println("Car starts with a button");
    }
}

public class Main {

    public static void main(String[] args) {

        Vehicle vehicle = new Car("Toyota");

        vehicle.displayBrand();

        vehicle.start();
    }
}
```

#### Output

```text
Brand: Toyota
Car starts with a button
```

### 15.2 Rules of abstract classes

- Cannot be instantiated directly.
- Can have constructors.
- Can contain instance variables.
- Can contain static methods.
- Can contain final methods.
- Can contain concrete methods.
- Can contain zero or more abstract methods.
- A concrete subclass must implement all remaining abstract methods.
- An abstract method cannot be private, static or final.
- A class cannot be both abstract and final.

#### Important interview question

**Why does an abstract class have a constructor if we cannot create its object directly?**

Its constructor initializes the superclass portion of a subclass object.

```java
abstract class Parent {

    Parent() {

        System.out.println("Parent constructor");
    }
}

class Child extends Parent {

    Child() {

        System.out.println("Child constructor");
    }
}
```

```java
Child obj = new Child();
```

#### Output

```text
Parent constructor
Child constructor
```
