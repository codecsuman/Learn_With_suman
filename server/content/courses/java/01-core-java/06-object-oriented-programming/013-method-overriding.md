---
{
  "schemaVersion": 1,
  "id": "java-core-java-object-oriented-programming-method-overriding",
  "slug": "method-overriding",
  "title": "13. Method Overriding",
  "order": 13,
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
## 13. Method Overriding

### 13.1 What is Method Overriding?

Method overriding occurs when a subclass provides its own implementation of an inherited instance method.

It enables runtime polymorphism.

#### Example

```java
class Animal {

    void sound() {

        System.out.println("Animal makes a sound");
    }
}

class Dog extends Animal {

    @Override
    void sound() {

        System.out.println("Dog barks");
    }
}

class Cat extends Animal {

    @Override
    void sound() {

        System.out.println("Cat meows");
    }
}

public class Main {

    public static void main(String[] args) {

        Animal a1 = new Dog();

        Animal a2 = new Cat();

        a1.sound();

        a2.sound();
    }
}
```

#### Output

```text
Dog barks
Cat meows
```

### 13.2 Understanding runtime polymorphism

```java
Animal a1 = new Dog();
```

| Part | Meaning |
|---|---|
| `Animal` | Reference type |
| `a1` | Reference variable |
| `new Dog()` | Actual object |
| `a1.sound()` | Executes the overridden Dog implementation |

The compiler checks which methods are available through the reference type.

At runtime, Java selects the overridden instance method according to the actual object.

This is called **dynamic method dispatch**.

### 13.3 Rules of method overriding

- Method name must match.
- Parameter signature must match.
- Return type must be compatible.
- Access cannot become more restrictive.
- Final methods cannot be overridden.
- Private methods cannot be overridden.
- Static methods are hidden.
- Constructors cannot be overridden.
- An overriding method cannot declare broader checked exceptions.
- `@Override` is recommended to detect mistakes.

### 13.4 Upcasting

Assigning a child object to a parent reference.

```java
Animal animal = new Dog();
```

Upcasting is automatic.

### 13.5 Downcasting

Converting a parent reference back to a compatible child type.

```java
class Animal {

    void eat() {

        System.out.println("Eating");
    }
}

class Dog extends Animal {

    void bark() {

        System.out.println("Barking");
    }
}

public class Main {

    public static void main(String[] args) {

        Animal animal = new Dog();

        if (animal instanceof Dog) {

            Dog dog = (Dog) animal;

            dog.bark();
        }
    }
}
```

#### Output

```text
Barking
```

An incompatible downcast causes `ClassCastException`.

Modern Java also supports pattern matching.

```java
if (animal instanceof Dog dog) {

    dog.bark();
}
```

### 13.6 Method Overloading vs Method Overriding

| Feature | Overloading | Overriding |
|---|---|---|
| Polymorphism | Compile-time | Runtime |
| Method name | Same | Same |
| Parameters | Different | Same signature |
| Inheritance | Optional | Required subtype relationship |
| Return type | May differ | Compatible |
| Static methods | Supported | Method hiding applies |
| Final methods | Can have overloads | Cannot be overridden |
| Private methods | Can have overloads | Cannot be overridden |
| Selection | Compiler | Runtime dispatch |
