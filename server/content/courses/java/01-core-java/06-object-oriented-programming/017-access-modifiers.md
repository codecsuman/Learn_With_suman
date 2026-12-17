---
{
  "schemaVersion": 1,
  "id": "java-core-java-object-oriented-programming-access-modifiers",
  "slug": "access-modifiers",
  "title": "17. Access Modifiers",
  "order": 17,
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
## 17. Access Modifiers

### 17.1 What are Access Modifiers?

Access modifiers control where classes, variables, methods and constructors can be accessed.

Java provides four access levels.

- Private
- Default or package-private
- Protected
- Public

### 17.2 Access modifier comparison

| Access modifier | Same class | Same package | Different package subclass | Different package unrelated class |
|---|---|---|---|---|
| `private` | Yes | No | No | No |
| Default | Yes | Yes | No | No |
| `protected` | Yes | Yes | Yes, with restrictions | No |
| `public` | Yes | Yes | Yes | Yes |

This table assumes the containing type is accessible. Protected access across packages follows Java's subclass reference rules.

### 17.3 Private

Accessible within the declaring class and its enclosing nested-class context.

```java
class Student {

    private int marks = 90;

    public int getMarks() {

        return marks;
    }
}
```

### 17.4 Default access

When no access modifier is specified, package-private access applies.

```java
class Student {

    int marks = 90;

    void display() {

        System.out.println(marks);
    }
}
```

These members are accessible within the same package.

### 17.5 Protected

```java
class Parent {

    protected int number = 100;
}

class Child extends Parent {

    void display() {

        System.out.println(number);
    }
}
```

### 17.6 Public

```java
public class Student {

    public void display() {

        System.out.println("Public method");
    }
}
```

Public members can be accessed wherever their declaring types are accessible.

#### Important interview points

- Top-level classes can be public or package-private.
- Top-level classes cannot be private or protected.
- Constructors can be private.
- Private constructors can restrict external object creation.
- Private methods cannot be overridden.
- An overriding method cannot reduce the original method's visibility.
