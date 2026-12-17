---
{
  "schemaVersion": 1,
  "id": "java-core-java-modern-java-features-9-default-and-static-interface-methods",
  "slug": "9-default-and-static-interface-methods",
  "title": "10.9 Default and Static Interface Methods",
  "order": 25,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Modern Java"
  ],
  "role": "lesson",
  "topicGroup": "Modern Java Features",
  "difficulty": "intermediate"
}
---
## 10.9 Default and Static Interface Methods

Before Java 8, interfaces could not declare default and static methods with implementations in the way they can today.

### Default method

A default method contains an implementation that implementing classes can inherit or override.

### Static method

A static interface method belongs to the interface and is called using its name.

```java
interface Vehicle {

    void start();

    default void stop() {
        System.out.println("Vehicle stopped");
    }

    static void information() {
        System.out.println("Vehicle information");
    }
}

class Car implements Vehicle {

    @Override
    public void start() {
        System.out.println("Car started");
    }
}

public class Main {
    public static void main(String[] args) {

        Car car = new Car();

        car.start();
        car.stop();

        Vehicle.information();
    }
}
```

**Output**

```text
Car started
Vehicle stopped
Vehicle information
```

### Comparison

| Feature | Default method | Static method |
|---|---|---|
| Has implementation | Yes | Yes |
| Inherited by implementing class | Yes | No |
| Can be overridden | Yes | No |
| Called using | Object | Interface name |

### Default method conflict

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
        B.super.show();
    }
}
```

When two unrelated interfaces provide the same default method, the implementing class must resolve the conflict.
