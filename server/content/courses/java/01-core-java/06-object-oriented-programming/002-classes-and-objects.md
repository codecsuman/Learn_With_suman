---
{
  "schemaVersion": 1,
  "id": "java-core-java-object-oriented-programming-classes-and-objects",
  "slug": "classes-and-objects",
  "title": "2. Classes and Objects",
  "order": 2,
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
## 2. Classes and Objects

### 2.1 What is a Class?

A class is a blueprint or template used to create objects.

A class can contain:

- Instance variables
- Static variables
- Methods
- Constructors
- Initialization blocks
- Nested classes

#### Syntax

```java
class ClassName {

    // Variables

    // Constructors

    // Methods
}
```

#### Example

```java
class Student {

    // Properties
    String name;
    int age;
    int rollNumber;

    // Behaviour
    void displayDetails() {
        System.out.println("Name: " + name);
        System.out.println("Age: " + age);
        System.out.println("Roll Number: " + rollNumber);
    }
}
```

Here, `Student` is a class that defines what information a student contains and what operations a student can perform.

### 2.2 What is an Object?

An object is an instance of a class.

Every object has three main characteristics.

| Characteristic | Description | Example |
|---|---|---|
| State | Current data of the object | Name, age |
| Behaviour | Operations performed by the object | study(), displayDetails() |
| Identity | Distinguishes one object from another | Individual object identity |

#### Complete program

```java
class Student {

    String name;
    int age;
    int rollNumber;

    void displayDetails() {
        System.out.println("Name: " + name);
        System.out.println("Age: " + age);
        System.out.println("Roll Number: " + rollNumber);
    }
}

public class Main {

    public static void main(String[] args) {

        // Creating first object
        Student s1 = new Student();

        s1.name = "Suman";
        s1.age = 22;
        s1.rollNumber = 101;

        // Creating second object
        Student s2 = new Student();

        s2.name = "Rahul";
        s2.age = 23;
        s2.rollNumber = 102;

        s1.displayDetails();
        s2.displayDetails();
    }
}
```

#### Output

```text
Name: Suman
Age: 22
Roll Number: 101
Name: Rahul
Age: 23
Roll Number: 102
```

#### Understanding object creation

```java
Student s1 = new Student();
```

| Part | Explanation |
|---|---|
| `Student` | Reference variable type |
| `s1` | Reference variable name |
| `new` | Creates a new object |
| `Student()` | Invokes the constructor |
| `=` | Assigns the object reference |

#### Memory representation

```mermaid
flowchart LR
    A["Reference s1"] --> B["Student object 1<br/>Suman, 22, 101"]
    C["Reference s2"] --> D["Student object 2<br/>Rahul, 23, 102"]
```

Each object has its own instance variables.

#### Multiple references to the same object

```java
Student s1 = new Student();

s1.name = "Suman";

Student s2 = s1;

s2.name = "Rahul";

System.out.println(s1.name);
```

#### Output

```text
Rahul
```

#### Why?

Both `s1` and `s2` refer to the same object. Changing the object through either reference affects the same data.

### 2.3 Class vs Object

| Class | Object |
|---|---|
| Blueprint | Instance of a class |
| Defines properties | Contains actual instance values |
| Defines methods | Can invoke methods |
| Declared using `class` | Commonly created using `new` |
| One class can define many objects | Each object has its own identity |

#### Interview questions

1. What is a class?
2. What is an object?
3. Can we create multiple objects from one class?
4. What happens when we use the `new` keyword?
5. Can multiple references point to the same object?
6. What happens when an object becomes unreachable?

**Answer to question 6:** An unreachable object becomes eligible for garbage collection. The JVM decides when to reclaim its memory.
