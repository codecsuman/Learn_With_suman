---
{
  "schemaVersion": 1,
  "id": "java-core-java-object-oriented-programming-static-keyword",
  "slug": "static-keyword",
  "title": "7. `static` Keyword",
  "order": 7,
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
## 7. `static` Keyword

### 7.1 What is `static`?

The `static` keyword makes a member belong to the class itself.

Static members can be accessed using the class name without creating an instance.

#### Static can be used with

- Variables
- Methods
- Initialization blocks
- Nested classes

### 7.2 Static variable

A static variable is shared among all instances of a class.

```java
class Student {

    String name;

    static String college = "ABC College";

    Student(String name) {

        this.name = name;
    }

    void display() {

        System.out.println(name + " " + college);
    }
}

public class Main {

    public static void main(String[] args) {

        Student s1 = new Student("Suman");
        Student s2 = new Student("Rahul");

        s1.display();
        s2.display();

        Student.college = "XYZ College";

        s1.display();
        s2.display();
    }
}
```

#### Output

```text
Suman ABC College
Rahul ABC College
Suman XYZ College
Rahul XYZ College
```

Changing the shared college variable affects both objects.

### 7.3 Object counter using static variable

```java
class Employee {

    static int count = 0;

    Employee() {

        count++;
    }
}

public class Main {

    public static void main(String[] args) {

        new Employee();
        new Employee();
        new Employee();

        System.out.println(Employee.count);
    }
}
```

#### Output

```text
3
```

#### Dry run

| Operation | Count |
|---|---:|
| Initial value | 0 |
| First object | 1 |
| Second object | 2 |
| Third object | 3 |

### 7.4 Static method

```java
class Calculator {

    static int add(int a, int b) {

        return a + b;
    }
}

public class Main {

    public static void main(String[] args) {

        System.out.println(Calculator.add(10, 20));
    }
}
```

#### Output

```text
30
```

#### Rules of static methods

- Can directly access static variables.
- Can directly call static methods.
- Require an object reference to access instance members.
- Cannot use `this` or `super`.
- Can be overloaded.
- Can be hidden by another static method in a subclass.

### 7.5 Static block

A static block executes during class initialization.

```java
public class Main {

    static {

        System.out.println("Static block executed");
    }

    public static void main(String[] args) {

        System.out.println("Main method executed");
    }
}
```

#### Output

```text
Static block executed
Main method executed
```

### 7.6 Static nested class

```java
class Outer {

    static class Inner {

        void display() {

            System.out.println("Static nested class");
        }
    }
}

public class Main {

    public static void main(String[] args) {

        Outer.Inner obj = new Outer.Inner();

        obj.display();
    }
}
```

### 7.7 Static vs Non-static

| Static | Non-static |
|---|---|
| Belongs to the class | Belongs to an object |
| Shared class variable | Separate instance variable |
| Accessed using class name | Accessed using object reference |
| No current object | Has a current object |
| Cannot directly use `this` | Can use `this` |
