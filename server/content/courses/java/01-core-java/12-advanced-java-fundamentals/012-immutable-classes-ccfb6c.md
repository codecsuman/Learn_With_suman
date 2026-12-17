---
{
  "schemaVersion": 1,
  "id": "java-core-java-advanced-java-fundamentals-immutable-classes-ccfb6c4c3f",
  "slug": "immutable-classes",
  "title": "Immutable classes",
  "order": 12,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 4313,
  "sourceEndLine": 4378,
  "sourceHeading": "Immutable Classes"
}
---
### 12.12 Immutable Classes

An immutable object cannot change its observable state after construction.

String is a common immutable Java class.
Rules for creating a simple immutable class

### 1. Prevent subclasses from introducing mutability, commonly with final.


### 2. Declare instance fields private final.


### 3. Initialize fields through the constructor.


### 4. Do not provide setters.


### 5. Make defensive copies of mutable objects.


### 6. Do not expose mutable internal state.


### Example


```java
final class Student {

    private final int id;
    private final String name;

    public Student(int id, String name) {

        this.id = id;
        this.name = name;
    }

    public int getId() {

        return id;
    }

    public String getName() {

        return name;
    }
}
```

Immutable class containing a list

```java
final class Employee {

    private final String name;
    private final List<String> roles;

    public Employee(
            String name,
            List<String> roles) {

        this.name = name;

        this.roles = List.copyOf(roles);
    }

    public String getName() {

        return name;
    }

    public List<String> getRoles() {

        return roles;
    }
}
List.copyOf() creates an unmodifiable snapshot of the list structure. Since String objects are immutable, this example does not expose mutable elements.
```

Advantages
- Easier thread-safe sharing.
- Predictable state.
- Suitable for HashMap keys.
- Easier debugging.
- Fewer accidental modifications.
Important: Declaring an object reference final prevents reassignment, but does not by itself make the referenced object immutable.
