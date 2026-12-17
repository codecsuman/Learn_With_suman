---
{
  "schemaVersion": 1,
  "id": "java-core-java-modern-java-features-default-and-static-interface-methods-3523e16d4b",
  "slug": "default-and-static-interface-methods",
  "title": "Default and static interface methods",
  "order": 9,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 2805,
  "sourceEndLine": 2854,
  "sourceHeading": "Default and Static Interface Methods"
}
---
### 10.9 Default and Static Interface Methods

Java 8 introduced default and static methods in interfaces.
Default method

```java
interface Vehicle {

    default void start() {

        System.out.println("Vehicle started");
    }
}

class Car implements Vehicle {
}
```

Car car = new Car();

```java
car.start();
```

The implementing class inherits the default method and may override it.
Static method

```java
interface Vehicle {

    static void info() {

        System.out.println("Vehicle interface");
    }
}
```

Call it using the interface name.

```java
Vehicle.info();
```

Default method conflict

```java
interface A {

    default void show() {
        System.out.println("A");
    }
}

interface B {

    default void show() {
        System.out.println("B");
    }
}

class Test implements A, B {

    @Override
    public void show() {

        A.super.show();
    }
}
```

The implementing class resolves conflicting default methods explicitly.
