---
{
  "schemaVersion": 1,
  "id": "java-core-java-advanced-java-fundamentals-13-shallow-copy-and-deep-copy",
  "slug": "13-shallow-copy-and-deep-copy",
  "title": "12.13 Shallow Copy and Deep Copy",
  "order": 34,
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
## 12.13 Shallow Copy and Deep Copy

### Shallow Copy

A shallow copy creates a new outer object while sharing references to nested objects.

### Deep Copy

A deep copy creates independent copies of the relevant mutable nested objects.

### Example

```java
class Address {

    String city;

    Address(String city) {
        this.city = city;
    }
}

class Student {

    String name;
    Address address;

    Student(String name, Address address) {

        this.name = name;
        this.address = address;
    }
}
```

### Shallow copy

```java
Student original = new Student(
    "Suman", new Address("Kolkata")
);

Student copy = new Student(
    original.name,
    original.address
);

copy.address.city = "Delhi";

System.out.println(original.address.city);
```

**Output**

```text
Delhi
```

Both objects refer to the same `Address`.

```mermaid
flowchart TD
    A[Original Student] --> C[Shared Address]
    B[Copied Student] --> C
```

### Deep copy

```java
Student original = new Student(
    "Suman", new Address("Kolkata")
);

Student copy = new Student(
    original.name,
    new Address(original.address.city)
);

copy.address.city = "Delhi";

System.out.println(original.address.city);

System.out.println(copy.address.city);
```

**Output**

```text
Kolkata
Delhi
```

```mermaid
flowchart TD
    A[Original Student] --> B[Address Kolkata]
    C[Copied Student] --> D[Address Delhi]
```

### Comparison

| Shallow copy | Deep copy |
|---|---|
| Shares nested references | Copies mutable nested objects |
| Generally faster | Generally more expensive |
| Uses less additional memory | Uses more additional memory |
| Nested changes may affect original | Independent nested changes |
