---
{
  "schemaVersion": 1,
  "id": "java-core-java-object-oriented-programming-inheritance-and-its-types",
  "slug": "inheritance-and-its-types",
  "title": "10. Inheritance and Its Types",
  "order": 10,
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
## 10. Inheritance and Its Types

### 10.1 What is Inheritance?

Inheritance is a mechanism through which one class acquires accessible properties and behaviours from another class.

The `extends` keyword is used for class inheritance.

#### Terminology

| Term | Meaning |
|---|---|
| Parent class | Class being inherited |
| Child class | Class inheriting another class |
| Superclass | Parent class |
| Subclass | Child class |
| IS-A relationship | Relationship represented by inheritance |

#### Example

```java
class Animal {

    void eat() {

        System.out.println("Animal is eating");
    }
}

class Dog extends Animal {

    void bark() {

        System.out.println("Dog is barking");
    }
}

public class Main {

    public static void main(String[] args) {

        Dog dog = new Dog();

        dog.eat();
        dog.bark();
    }
}
```

#### Output

```text
Animal is eating
Dog is barking
```

The `Dog` class inherits the accessible `eat()` method from `Animal`.

### 10.2 Types of Inheritance

#### A. Single inheritance

One child class inherits one parent class.

```mermaid
flowchart TD
    A["Animal"] --> B["Dog"]
```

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
```

#### B. Multilevel inheritance

A class inherits another class that already inherits a parent class.

```mermaid
flowchart TD
    A["Animal"] --> B["Dog"]
    B --> C["Puppy"]
```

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

class Puppy extends Dog {

    void weep() {

        System.out.println("Weeping");
    }
}

public class Main {

    public static void main(String[] args) {

        Puppy puppy = new Puppy();

        puppy.eat();
        puppy.bark();
        puppy.weep();
    }
}
```

#### Output

```text
Eating
Barking
Weeping
```

#### C. Hierarchical inheritance

Multiple child classes inherit the same parent class.

```mermaid
flowchart TD
    A["Animal"] --> B["Dog"]
    A --> C["Cat"]
    A --> D["Cow"]
```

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

class Cat extends Animal {

    void meow() {
        System.out.println("Meowing");
    }
}
```

#### D. Multiple inheritance

A class inherits from multiple parent classes.

Java does not support multiple inheritance of classes.

```java
// Invalid Java code

class C extends A, B {

}
```

Java supports multiple inheritance of type through interfaces.

```java
interface Camera {

    void takePhoto();
}

interface MusicPlayer {

    void playMusic();
}

class Smartphone implements Camera, MusicPlayer {

    @Override
    public void takePhoto() {

        System.out.println("Taking photo");
    }

    @Override
    public void playMusic() {

        System.out.println("Playing music");
    }
}
```

#### E. Hybrid inheritance

Hybrid inheritance combines multiple inheritance patterns.

Java supports such structures using classes and interfaces.

```mermaid
flowchart TD
    A["Device"] --> B["Smartphone"]
    C["Camera interface"] --> B
    D["MusicPlayer interface"] --> B
```

```java
class Device {

    void powerOn() {
        System.out.println("Device started");
    }
}

interface Camera {

    void click();
}

interface MusicPlayer {

    void play();
}

class Smartphone extends Device
        implements Camera, MusicPlayer {

    public void click() {
        System.out.println("Photo captured");
    }

    public void play() {
        System.out.println("Music playing");
    }
}
```

### 10.3 Diamond problem

Suppose two parent types provide different implementations of the same method.

```mermaid
flowchart TD
    A["Parent A"] --> B["Parent B"]
    A --> C["Parent C"]
    B --> D["Child D"]
    C --> D
```

The child needs a rule to determine which implementation to use.

Java avoids multiple class inheritance and requires explicit resolution of conflicting unrelated interface default methods.

```java
interface A {

    default void display() {

        System.out.println("Interface A");
    }
}

interface B {

    default void display() {

        System.out.println("Interface B");
    }
}

class C implements A, B {

    @Override
    public void display() {

        A.super.display();

        B.super.display();
    }
}
```

### 10.4 Inheritance support in Java

| Type | Supported |
|---|---|
| Single | Yes |
| Multilevel | Yes |
| Hierarchical | Yes |
| Multiple through classes | No |
| Multiple through interfaces | Yes |
| Hybrid using interfaces | Yes |

#### Important inheritance rules

- Constructors are not inherited.
- Private members cannot be directly accessed by subclasses.
- Final classes cannot be extended.
- A class can directly extend only one class.
- A class can implement multiple interfaces.
- Every ordinary Java class ultimately inherits from `Object`.
