---
{
  "schemaVersion": 1,
  "id": "java-core-java-modern-java-features-11-records",
  "slug": "11-records",
  "title": "10.11 Records",
  "order": 27,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Modern Java"
  ],
  "role": "lesson",
  "topicGroup": "Modern Java Features",
  "difficulty": "intermediate"
}
---
## 10.11 Records

### What is a Record?

A record is a special type of Java class designed to represent a fixed set of data values with a concise declaration.

Records became a standard feature in Java 16.

### Traditional class

```java
class Student {

    private final int id;
    private final String name;

    public Student(int id, String name) {
        this.id = id;
        this.name = name;
    }

    public int id() {
        return id;
    }

    public String name() {
        return name;
    }
}
```

### Using a record

```java
record Student(int id, String name) {}
```

Java automatically provides the following members.

- Private final component fields
- Canonical constructor
- Accessor methods
- `equals()`
- `hashCode()`
- `toString()`

### Example

```java
record Student(int id, String name) {}

public class Main {
    public static void main(String[] args) {

        Student student = new Student(101, "Suman");

        System.out.println(student.id());
        System.out.println(student.name());
        System.out.println(student);
    }
}
```

**Output**

```text
101
Suman
Student[id=101, name=Suman]
```

### Record with validation

```java
record Student(int id, String name) {

    public Student {

        if (id <= 0) {
            throw new IllegalArgumentException(
                "Invalid student ID"
            );
        }
    }
}
```

### Important rules

- Records are implicitly final.
- Records can implement interfaces.
- Records cannot extend another user-defined class.
- Records can contain methods and static fields.
- Records provide shallow immutability.
- Mutable components require defensive copying when deep immutability is needed.
