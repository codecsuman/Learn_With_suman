---
{
  "schemaVersion": 1,
  "id": "java-core-java-advanced-java-fundamentals-11-serialization-and-deserialization",
  "slug": "11-serialization-and-deserialization",
  "title": "12.11 Serialization and Deserialization",
  "order": 32,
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
## 12.11 Serialization and Deserialization

### Serialization

Serialization converts an object's supported state into a byte stream.

### Deserialization

Deserialization reconstructs an object from a byte stream.

### Serializable class

```java
import java.io.Serializable;

class Student implements Serializable {

    private static final long serialVersionUID = 1L;

    int id;
    String name;

    transient String temporaryNote;

    Student(int id, String name, String temporaryNote) {

        this.id = id;
        this.name = name;
        this.temporaryNote = temporaryNote;
    }
}
```

### Serialization example

```java
Student student = new Student(
    101, "Suman", "Temporary data"
);

try (ObjectOutputStream output =
         new ObjectOutputStream(
             new FileOutputStream("student.ser")
         )) {

    output.writeObject(student);
}
```

### Deserialization example

For a trusted file created by the application itself

```java
try (ObjectInputStream input =
         new ObjectInputStream(
             new FileInputStream("student.ser")
         )) {

    Student student = (Student) input.readObject();

    System.out.println(student.id);
    System.out.println(student.name);
    System.out.println(student.temporaryNote);
}
```

**Output**

```text
101
Suman
null
```

These examples require `java.io.*` imports and appropriate exception handling.

### Important keywords

#### transient

Prevents a field from participating in default Java serialization.

```java
transient String temporaryNote;
```

#### serialVersionUID

A version identifier used to check serialization compatibility.

```java
private static final long serialVersionUID = 1L;
```

### Important interview points

- Static fields are not part of the serialized instance state.
- Transient fields are skipped during default serialization.
- `Serializable` is a marker interface.
- Object references are serialized recursively when supported.
- Never deserialize untrusted native Java serialized data. Prefer structured formats with explicit validation for external input.
