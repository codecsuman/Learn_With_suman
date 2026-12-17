---
{
  "schemaVersion": 1,
  "id": "java-core-java-object-oriented-programming-super-keyword",
  "slug": "super-keyword",
  "title": "6. `super` Keyword",
  "order": 6,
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
## 6. `super` Keyword

### 6.1 What is `super`?

The `super` keyword is used to access members of the immediate parent class and invoke its constructor.

#### Uses of `super`

- Access parent class variables
- Call parent class methods
- Call parent class constructors

### 6.2 Accessing parent class variables

```java
class Parent {

    int number = 100;
}

class Child extends Parent {

    int number = 200;

    void display() {

        System.out.println(number);

        System.out.println(super.number);
    }
}

public class Main {

    public static void main(String[] args) {

        Child obj = new Child();

        obj.display();
    }
}
```

#### Output

```text
200
100
```

### 6.3 Calling parent class methods

```java
class Animal {

    void sound() {

        System.out.println("Animal makes a sound");
    }
}

class Dog extends Animal {

    @Override
    void sound() {

        super.sound();

        System.out.println("Dog barks");
    }
}

public class Main {

    public static void main(String[] args) {

        Dog dog = new Dog();

        dog.sound();
    }
}
```

#### Output

```text
Animal makes a sound
Dog barks
```

### 6.4 Calling parent class constructors

```java
class Parent {

    Parent(String name) {

        System.out.println("Parent: " + name);
    }
}

class Child extends Parent {

    Child() {

        super("Suman");

        System.out.println("Child constructor");
    }
}

public class Main {

    public static void main(String[] args) {

        Child obj = new Child();
    }
}
```

#### Output

```text
Parent: Suman
Child constructor
```

If a constructor contains no explicit constructor invocation, Java generally inserts an implicit `super()` call. The parent must have an accessible no-argument constructor for that call to succeed.

### 6.5 `this` vs `super`

| `this` | `super` |
|---|---|
| Refers to the current object | Provides access to parent class members |
| Accesses current object fields | Accesses parent fields |
| Calls current object methods | Calls parent implementation |
| `this()` calls another constructor in the same class | `super()` calls a parent constructor |
| Cannot be used in static context | Cannot be used in static context |

A constructor cannot directly invoke both `this()` and `super()`. A chain of `this()` calls must eventually reach a parent constructor.
