---
{
  "schemaVersion": 1,
  "id": "java-core-java-object-oriented-programming-constructor-overloading",
  "slug": "constructor-overloading",
  "title": "4. Constructor Overloading",
  "order": 4,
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
## 4. Constructor Overloading

### 4.1 What is Constructor Overloading?

Constructor overloading means defining multiple constructors inside the same class with different parameter lists.

It allows objects to be initialized in different ways.

#### Example

```java
class Student {

    String name;
    int age;

    // Constructor 1
    Student() {
        name = "Unknown";
        age = 0;
    }

    // Constructor 2
    Student(String name) {
        this.name = name;
        age = 0;
    }

    // Constructor 3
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

        Student s1 = new Student();

        Student s2 = new Student("Suman");

        Student s3 = new Student("Rahul", 23);

        s1.display();
        s2.display();
        s3.display();
    }
}
```

#### Output

```text
Unknown 0
Suman 0
Rahul 23
```

#### Dry run

| Object creation | Constructor selected | Name | Age |
|---|---|---|---|
| `new Student()` | `Student()` | Unknown | 0 |
| `new Student("Suman")` | `Student(String)` | Suman | 0 |
| `new Student("Rahul", 23)` | `Student(String, int)` | Rahul | 23 |

#### Ways to overload a constructor

- Different number of parameters
- Different parameter types
- Different order of parameter types

```java
Student(int age) { }

Student(String name) { }

Student(String name, int age) { }

Student(int age, String name) { }
```

Changing only parameter names does not create a different constructor signature.
