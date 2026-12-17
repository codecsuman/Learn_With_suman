---
{
  "schemaVersion": 1,
  "id": "java-core-java-advanced-java-fundamentals-serialization-and-deserialization-2410be6730",
  "slug": "serialization-and-deserialization",
  "title": "Serialization and deserialization",
  "order": 11,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 4235,
  "sourceEndLine": 4312,
  "sourceHeading": "Serialization and Deserialization"
}
---
### 12.11 Serialization and Deserialization

Serialization converts an object&#x27;s state into a byte representation.

Deserialization reconstructs an object from serialized data.
Java objectStudent(id=101, name=&quot;Suman&quot;)
↓ Serialization
Byte stream / student.ser
Stored or transferred representation
↓ Deserialization
Reconstructed objectStudent(id=101, name=&quot;Suman&quot;)
Serializable class

```java
import java.io.Serializable;

class Student implements Serializable {

    private static final long serialVersionUID = 1L;

    int id;

    String name;

    transient String password;

    Student(int id, String name, String password) {

        this.id = id;
        this.name = name;
        this.password = password;
    }
}
```

Serialization
Student student = new Student(
    101, &quot;Suman&quot;, &quot;secret&quot;
);

try (ObjectOutputStream output =
        new ObjectOutputStream(
            new FileOutputStream(&quot;student.ser&quot;)
        )) {


```java
    output.writeObject(student);

} catch (IOException e) {

    System.out.println(e.getMessage());
}
```

Deserialization
try (ObjectInputStream input =
        new ObjectInputStream(
            new FileInputStream(&quot;student.ser&quot;)
        )) {

    Student student = (Student) input.readObject();


```java
    System.out.println(student.id);
    System.out.println(student.name);
    System.out.println(student.password);

} catch (IOException | ClassNotFoundException e) {

    System.out.println(e.getMessage());
}
```

Use import java.io.*; for the stream examples.


### Output:

101
Suman
null
Important concepts

| Concept | Meaning |
| --- | --- |
| Serializable | Marker interface enabling standard object serialization |
| transient | Excludes an instance field from default serialization |
| serialVersionUID | Version compatibility identifier |
| ObjectOutputStream | Writes serialized objects |
| ObjectInputStream | Reads serialized objects |
| NotSerializableException | Object graph contains unsupported objects |
| InvalidClassException | Class serialization incompatibility or related problem |

Security best practice: Avoid deserializing untrusted native Java serialized data. For many modern APIs, JSON-based serialization is a more suitable choice, with proper input validation.
