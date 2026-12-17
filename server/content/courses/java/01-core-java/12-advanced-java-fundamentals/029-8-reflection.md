---
{
  "schemaVersion": 1,
  "id": "java-core-java-advanced-java-fundamentals-8-reflection",
  "slug": "8-reflection",
  "title": "12.8 Reflection",
  "order": 29,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Advanced Java"
  ],
  "role": "lesson",
  "topicGroup": "Advanced Java Fundamentals",
  "difficulty": "intermediate"
}
---
## 12.8 Reflection

### What is Reflection?

Reflection allows Java programs to inspect classes, fields, constructors and methods at runtime.

Package

```java
import java.lang.reflect.*;
```

### Example

```java
import java.lang.reflect.Method;

class Student {

    public void display() {
        System.out.println("Student details");
    }

    public void study() {
        System.out.println("Student studying");
    }
}

public class Main {

    public static void main(String[] args) {

        Class<Student> type = Student.class;

        System.out.println(type.getName());

        Method[] methods = type.getDeclaredMethods();

        for (Method method : methods) {
            System.out.println(method.getName());
        }
    }
}
```

**Possible output**

```text
Student
display
study
```

The reflection API does not guarantee this method order.

### Invoke a method dynamically

```java
Student student = new Student();

Method method = Student.class.getMethod("display");

method.invoke(student);
```

The enclosing method must handle or declare the relevant reflection exceptions.

### Important methods

| Method | Purpose |
|---|---|
| `getName()` | Get class name |
| `getDeclaredMethods()` | Get declared methods |
| `getDeclaredFields()` | Get declared fields |
| `getConstructors()` | Get public constructors |
| `getSuperclass()` | Get parent class |
| `getInterfaces()` | Get implemented interfaces |
| `getAnnotation()` | Read an annotation |
| `invoke()` | Execute a method dynamically |

### Real-world uses

- Dependency injection
- ORM frameworks
- Testing frameworks
- Object mapping
- Runtime configuration

Reflection can introduce runtime errors, access restrictions and performance overhead.
