---
{
  "schemaVersion": 1,
  "id": "java-core-java-object-oriented-programming-object-class",
  "slug": "object-class",
  "title": "19. Object Class",
  "order": 19,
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
## 19. Object Class

### 19.1 What is the Object Class?

The `Object` class is the root superclass of the Java class hierarchy.

It belongs to the `java.lang` package.

```java
class Student {

}
```

This implicitly extends `Object`.

```java
class Student extends Object {

}
```

### 19.2 Important methods of Object class

| Method | Purpose |
|---|---|
| `toString()` | Returns a textual representation |
| `equals()` | Checks logical equality when appropriately overridden |
| `hashCode()` | Returns a hash code |
| `getClass()` | Returns runtime class information |
| `clone()` | Supports object copying |
| `wait()` | Causes a thread to wait on an object's monitor |
| `notify()` | Wakes one waiting thread |
| `notifyAll()` | Wakes all waiting threads |
| `finalize()` | Legacy cleanup method, deprecated for removal |

### 19.3 `toString()` method

Without overriding `toString()`:

```java
class Student {

    String name = "Suman";
}

public class Main {

    public static void main(String[] args) {

        Student student = new Student();

        System.out.println(student);
    }
}
```

#### Example output

```text
Student@5acf9800
```

The default representation contains the class name and a hexadecimal hash code. It is not guaranteed to be a physical memory address.

#### Overriding `toString()`

```java
class Student {

    String name;
    int age;

    Student(String name, int age) {

        this.name = name;
        this.age = age;
    }

    @Override
    public String toString() {

        return "Student{name='" + name
                + "', age=" + age + "}";
    }
}

public class Main {

    public static void main(String[] args) {

        Student student = new Student("Suman", 22);

        System.out.println(student);
    }
}
```

#### Output

```text
Student{name='Suman', age=22}
```

### 19.4 `equals()` method

By default, `Object.equals()` checks whether two references represent the same object.

```java
class Student {

    int id;

    Student(int id) {

        this.id = id;
    }
}
```

```java
Student s1 = new Student(101);

Student s2 = new Student(101);

System.out.println(s1 == s2);

System.out.println(s1.equals(s2));
```

#### Output

```text
false
false
```

Both objects contain the same ID, but they are separate objects.

### 19.5 Overriding `equals()` and `hashCode()`

```java
import java.util.Objects;

final class Student {

    private final int id;
    private final String name;

    Student(int id, String name) {

        this.id = id;
        this.name = name;
    }

    @Override
    public boolean equals(Object obj) {

        // Same reference
        if (this == obj) {

            return true;
        }

        // Null or different class
        if (obj == null ||
            getClass() != obj.getClass()) {

            return false;
        }

        // Convert Object into Student
        Student other = (Student) obj;

        // Compare actual data
        return id == other.id &&
               Objects.equals(name, other.name);
    }

    @Override
    public int hashCode() {

        return Objects.hash(id, name);
    }
}

public class Main {

    public static void main(String[] args) {

        Student s1 = new Student(101, "Suman");

        Student s2 = new Student(101, "Suman");

        System.out.println(s1 == s2);

        System.out.println(s1.equals(s2));

        System.out.println(
            s1.hashCode() == s2.hashCode()
        );
    }
}
```

#### Output

```text
false
true
true
```

### 19.6 Rules of `equals()`

| Property | Meaning |
|---|---|
| Reflexive | `a.equals(a)` must be true |
| Symmetric | If a equals b, b equals a |
| Transitive | If a equals b and b equals c, a equals c |
| Consistent | Same unchanged objects produce consistent results |
| Null comparison | `a.equals(null)` must be false for non-null a |

### 19.7 Contract between `equals()` and `hashCode()`

- Equal objects must produce equal hash codes.
- Different objects may produce the same hash code.
- Equal hash codes do not guarantee equal objects.
- Override `hashCode()` whenever you override `equals()`.

This is especially important for:

- HashMap
- HashSet
- Hashtable
- ConcurrentHashMap

### 19.8 `==` vs `equals()`

| `==` | `equals()` |
|---|---|
| Operator | Method |
| Compares primitive values | Used with objects |
| Compares object references | Can compare logical content |
| Cannot be overridden | Can be overridden |

#### Frequently asked output question

```java
String a = new String("Java");

String b = new String("Java");

System.out.println(a == b);

System.out.println(a.equals(b));
```

#### Output

```text
false
true
```

### 19.9 `getClass()` method

```java
String name = "Suman";

System.out.println(name.getClass());

System.out.println(name.getClass().getName());
```

#### Output

```text
class java.lang.String
java.lang.String
```

### 19.10 `clone()` method

The inherited `Object.clone()` operation normally creates a shallow field-by-field copy.

```java
class Student implements Cloneable {

    int id;

    Student(int id) {

        this.id = id;
    }

    @Override
    public Student clone()
            throws CloneNotSupportedException {

        return (Student) super.clone();
    }
}

public class Main {

    public static void main(String[] args)
            throws CloneNotSupportedException {

        Student s1 = new Student(101);

        Student s2 = s1.clone();

        System.out.println(s2.id);

        System.out.println(s1 == s2);
    }
}
```

#### Output

```text
101
false
```

Copy constructors are often easier to understand and maintain.

### 19.11 `final`, `finally` and `finalize()`

| `final` | `finally` | `finalize()` |
|---|---|---|
| Keyword | Exception-handling block | Legacy Object method |
| Restricts changes | Executes cleanup logic during normal exception handling | Historically associated with garbage collection |
| Used with variables, methods and classes | Used with `try` | Deprecated for removal |

Avoid using `finalize()` for resource management. Prefer try-with-resources.
