---
{
  "schemaVersion": 1,
  "id": "java-core-java-advanced-java-fundamentals-12-immutable-classes",
  "slug": "12-immutable-classes",
  "title": "12.12 Immutable Classes",
  "order": 33,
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
## 12.12 Immutable Classes

### What is an Immutable Class?

An immutable class creates objects whose observable state cannot change after construction.

Examples include

- String
- Integer
- LocalDate
- BigInteger

### Rules for creating an immutable class

1. Prevent uncontrolled inheritance.
2. Declare fields private and final.
3. Initialize all fields through the constructor.
4. Avoid setter methods.
5. Make defensive copies of mutable inputs.
6. Avoid exposing mutable internal state.

### Example

```java
import java.util.List;

final class Student {

    private final int id;

    private final String name;

    private final List<String> subjects;

    public Student(
        int id,
        String name,
        List<String> subjects
    ) {

        this.id = id;
        this.name = name;

        // Defensive copy
        this.subjects = List.copyOf(subjects);
    }

    public int getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public List<String> getSubjects() {
        return subjects;
    }
}
```

### Why use `List.copyOf()`?

Suppose we directly assign the original list.

```java
this.subjects = subjects;
```

External code could modify that list and change the student's state.

`List.copyOf()` creates an unmodifiable snapshot. In this example, the elements are immutable strings, so this is sufficient.

### Benefits

- Easier thread safety
- Predictable behavior
- Suitable for HashMap keys
- Easier debugging
- Reduced accidental changes
