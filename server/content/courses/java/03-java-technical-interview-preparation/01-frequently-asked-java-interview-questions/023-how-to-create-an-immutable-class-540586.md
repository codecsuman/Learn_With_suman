---
{
  "schemaVersion": 1,
  "id": "java-java-technical-interview-preparation-frequently-as-how-to-create-an-immutable-class-5405861e4d",
  "slug": "how-to-create-an-immutable-class",
  "title": "How to create an immutable class?",
  "order": 23,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 18185,
  "sourceEndLine": 18209,
  "sourceHeading": "How to create an immutable class?"
}
---
### 23. How to create an immutable class?


```java
final class Employee {

    private final int id;
    private final String name;

    public Employee(int id, String name) {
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


### Rules:


### 1. Prevent unsafe subclassing.


### 2. Declare fields private and final.


### 3. Initialize fields through the constructor.


### 4. Do not provide setters.


### 5. Use defensive copies for mutable fields, such as arrays and lists.
