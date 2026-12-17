---
{
  "schemaVersion": 1,
  "id": "java-core-java-advanced-java-fundamentals-reflection-923b43eda5",
  "slug": "reflection",
  "title": "Reflection",
  "order": 8,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 4050,
  "sourceEndLine": 4103,
  "sourceHeading": "Reflection"
}
---
### 12.8 Reflection

Reflection allows a program to inspect and interact with classes, fields, methods and constructors at runtime.

```java
import java.lang.reflect.*;
```

Inspect a class

```java
class Student {

    private String name;

    public void display() {

        System.out.println("Student");
    }
}
Class<?> clazz = Student.class;

System.out.println(clazz.getName());

for (Method method : clazz.getDeclaredMethods()) {

    System.out.println(method.getName());
}
```

Obtain a Class object

```java
Class<?> c1 = Student.class;

Class<?> c2 = new Student().getClass();

Class<?> c3 = Class.forName("Student");
```

The last statement assumes Student is in the default package and requires handling or declaring ClassNotFoundException.
Creating an object dynamically
Student student = Student.class
    .getDeclaredConstructor()
    .newInstance();
Invoking a method dynamically
Method method = Student.class.getDeclaredMethod(&quot;display&quot;);


```java
method.invoke(student);
```

Reflective construction and invocation require appropriate exception handling.
Important reflection methods

| Method | Purpose |
| --- | --- |
| getName() | Class name |
| getDeclaredFields() | Declared fields |
| getDeclaredMethods() | Declared methods |
| getConstructors() | Public constructors |
| getDeclaredConstructor() | Find a declared constructor |
| getSuperclass() | Parent class |
| getInterfaces() | Implemented interfaces |
| getAnnotations() | Runtime-visible annotations |

Reflection applications
- Spring dependency injection.
- Hibernate ORM.
- JUnit testing.
- Jackson object mapping.
- Annotation processing at runtime.
Reflection has disadvantages, including reduced type safety, possible performance overhead and access restrictions.
