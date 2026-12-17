---
{
  "schemaVersion": 1,
  "id": "java-core-java-advanced-java-fundamentals-shallow-copy-and-deep-copy-fdc282f3db",
  "slug": "shallow-copy-and-deep-copy",
  "title": "Shallow copy and deep copy",
  "order": 13,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 4379,
  "sourceEndLine": 4443,
  "sourceHeading": "Shallow Copy and Deep Copy"
}
---
### 12.13 Shallow Copy and Deep Copy

Shallow copy
Copies the outer object or container while sharing nested object references.
Deep copy
Also copies the relevant mutable nested objects, so changes do not affect the original object&#x27;s independent state.
Shallow copy
Changing the shared mutable Address affects both students.Deep copy
Each student has its own independently mutable Address.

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

Shallow copy
Student original = new Student(
    &quot;Suman&quot;, new Address(&quot;Kolkata&quot;)
);

Student copy = new Student(
    original.name,
    original.address
);

copy.address.city = &quot;Delhi&quot;;


```java
System.out.println(original.address.city);
```

Output: Delhi
Deep copy
Student original = new Student(
    &quot;Suman&quot;, new Address(&quot;Kolkata&quot;)
);

Student copy = new Student(
    original.name,
    new Address(original.address.city)
);

copy.address.city = &quot;Delhi&quot;;


```java
System.out.println(original.address.city);
```

Output: Kolkata
Shallow vs Deep copy

| Shallow copy | Deep copy |
| --- | --- |
| Copies references of nested objects | Copies relevant nested mutable objects |
| Nested state may be shared | Nested mutable state is independent |
| Usually faster | Usually requires more time |
| Lower memory consumption | Higher memory consumption |

Copying can be implemented using copy constructors, factory methods, manual mapping or specialized libraries.
