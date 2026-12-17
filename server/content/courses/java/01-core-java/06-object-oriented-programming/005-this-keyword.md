---
{
  "schemaVersion": 1,
  "id": "java-core-java-object-oriented-programming-this-keyword",
  "slug": "this-keyword",
  "title": "5. `this` Keyword",
  "order": 5,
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
## 5. `this` Keyword

### 5.1 What is `this`?

The `this` keyword represents the current object of a class.

#### Uses of `this`

- Access current object instance variables
- Call current object methods
- Call another constructor of the same class
- Pass the current object as an argument
- Return the current object

### 5.2 Accessing instance variables

Consider the following incorrect code.

```java
class Student {

    String name;

    Student(String name) {

        name = name;
    }
}
```

Both occurrences of `name` refer to the constructor parameter.

The instance variable remains `null`.

#### Correct code

```java
class Student {

    String name;

    Student(String name) {

        this.name = name;
    }
}
```

#### Understanding the statement

```java
this.name = name;
```

| Expression | Meaning |
|---|---|
| `this.name` | Instance variable of the current object |
| `name` | Constructor parameter |
| `=` | Assigns the parameter value to the field |

### 5.3 Calling current class methods

```java
class Student {

    void study() {
        System.out.println("Student is studying");
    }

    void display() {
        this.study();
    }
}
```

Here, `this.study()` invokes the method on the current object.

### 5.4 Constructor chaining using `this()`

Constructor chaining means calling one constructor from another constructor.

```java
class Student {

    String name;
    int age;

    Student() {

        this("Unknown", 18);

        System.out.println("No-argument constructor");
    }

    Student(String name, int age) {

        this.name = name;
        this.age = age;

        System.out.println("Parameterized constructor");
    }
}

public class Main {

    public static void main(String[] args) {

        Student s1 = new Student();
    }
}
```

#### Output

```text
Parameterized constructor
No-argument constructor
```

#### Execution flow

1. `new Student()` invokes the no-argument constructor.
2. `this("Unknown", 18)` invokes the parameterized constructor.
3. The parameterized constructor initializes the fields.
4. Execution returns to the no-argument constructor.
5. The remaining statement executes.

For compatibility with commonly used Java versions such as Java 17 and 21, place `this()` first in the constructor. Java 25 and later permit certain statements before it under restricted conditions.

### 5.5 Passing the current object

```java
class Student {

    void display(Student student) {

        System.out.println("Object received");
    }

    void send() {

        display(this);
    }
}
```

### 5.6 Returning the current object

```java
class Student {

    Student getObject() {

        return this;
    }
}
```

This technique is commonly used in method chaining.

```java
class Student {

    String name;
    int age;

    Student setName(String name) {

        this.name = name;
        return this;
    }

    Student setAge(int age) {

        this.age = age;
        return this;
    }

    void display() {

        System.out.println(name + " " + age);
    }
}

public class Main {

    public static void main(String[] args) {

        Student s1 = new Student();

        s1.setName("Suman")
          .setAge(22)
          .display();
    }
}
```

#### Output

```text
Suman 22
```

**Important:** `this` cannot be used in a static context because a static method has no current object.
