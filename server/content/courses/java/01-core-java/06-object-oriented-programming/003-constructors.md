---
{
  "schemaVersion": 1,
  "id": "java-core-java-object-oriented-programming-constructors",
  "slug": "constructors",
  "title": "3. Constructors",
  "order": 3,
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
## 3. Constructors

### 3.1 What is a Constructor?

A constructor is a special class member used to initialize an object during its creation.

#### Rules of constructors

- Constructor name must match the class name.
- A constructor has no return type, including `void`.
- It is invoked during object creation.
- Constructors can be overloaded.
- Constructors cannot be inherited.
- Constructors cannot be overridden.
- Constructors cannot be `static`, `abstract` or `final`.
- Constructors can have access modifiers.

#### Syntax

```java
class Student {

    Student() {
        // Initialization logic
    }
}
```

#### Example

```java
class Student {

    Student() {
        System.out.println("Student object created");
    }
}

public class Main {

    public static void main(String[] args) {

        Student s1 = new Student();
        Student s2 = new Student();
    }
}
```

#### Output

```text
Student object created
Student object created
```

The constructor executes separately for each object creation.

### 3.2 Types of Constructors

#### A. Default constructor

When a class declares no constructor, the Java compiler automatically provides a default constructor.

```java
class Student {

    String name;
    int age;
}
```

```java
public class Main {

    public static void main(String[] args) {

        Student s1 = new Student();

        System.out.println(s1.name);
        System.out.println(s1.age);
    }
}
```

#### Output

```text
null
0
```

Instance variables receive default values during object initialization.

#### Default values of variables

| Data type | Default value |
|---|---|
| byte | 0 |
| short | 0 |
| int | 0 |
| long | 0L |
| float | 0.0f |
| double | 0.0d |
| boolean | false |
| char | `'\u0000'` |
| Reference types | null |

These default values apply to fields and array elements. Local variables must be assigned before reading them.

#### B. Explicit no-argument constructor

A constructor written by the programmer that accepts no parameters.

```java
class Student {

    String name;
    int age;

    Student() {
        name = "Unknown";
        age = 18;
    }

    void display() {
        System.out.println(name + " " + age);
    }
}

public class Main {

    public static void main(String[] args) {

        Student s1 = new Student();

        s1.display();
    }
}
```

#### Output

```text
Unknown 18
```

#### C. Parameterized constructor

A constructor that accepts arguments to initialize an object with specific values.

```java
class Student {

    String name;
    int age;

    Student(String name, int age) {

        this.name = name;
        this.age = age;
    }

    void display() {
        System.out.println(name + " " + age);
    }
}

public class Main {

    public static void main(String[] args) {

        Student s1 = new Student("Suman", 22);

        Student s2 = new Student("Rahul", 23);

        s1.display();
        s2.display();
    }
}
```

#### Output

```text
Suman 22
Rahul 23
```

#### D. Copy constructor

A copy constructor creates an object using the information of another object of the same class.

Java allows programmers to define this constructor manually.

```java
class Student {

    String name;
    int age;

    Student(String name, int age) {

        this.name = name;
        this.age = age;
    }

    // Copy constructor
    Student(Student other) {

        this.name = other.name;
        this.age = other.age;
    }

    void display() {
        System.out.println(name + " " + age);
    }
}

public class Main {

    public static void main(String[] args) {

        Student s1 = new Student("Suman", 22);

        Student s2 = new Student(s1);

        s2.name = "Rahul";

        s1.display();
        s2.display();
    }
}
```

#### Output

```text
Suman 22
Rahul 22
```

Here, two separate `Student` objects are created.

When copying mutable reference fields, you must decide whether the referenced objects should also be copied.

### 3.3 Shallow Copy vs Deep Copy

| Shallow copy | Deep copy |
|---|---|
| Copies reference values | Creates independent copies of nested mutable objects |
| Nested mutable objects may be shared | Selected nested objects are independent |
| Generally requires less copying | Generally requires more copying |
| Changes to shared objects can affect both copies | Changes to copied nested objects stay independent |

### 3.4 Constructor vs Method

| Constructor | Method |
|---|---|
| Initializes objects | Performs operations |
| Same name as class | Can have any valid method name |
| No return type | Has a return type or `void` |
| Invoked during construction | Invoked through a method call |
| Cannot be overridden | Eligible instance methods can be overridden |
| Cannot be inherited | Can be inherited depending on access |

#### Important interview question

**What happens if we write a parameterized constructor and try to create an object using a no-argument constructor?**

```java
class Student {

    Student(String name) {
        System.out.println(name);
    }
}
```

```java
Student s1 = new Student();
```

This produces a compilation error because Java provides a default constructor only when the class declares no constructors.
