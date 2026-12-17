---
{
  "schemaVersion": 1,
  "id": "java-java-technical-interview-preparation-frequently-as-difference-between-interface-and-abstract-cla-2499732666",
  "slug": "difference-between-interface-and-abstract-class",
  "title": "Difference between interface and abstract class",
  "order": 6,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 17867,
  "sourceEndLine": 17889,
  "sourceHeading": "Difference between interface and abstract class"
}
---
### 6. Difference between interface and abstract class


| Feature | Interface | Abstract class |
| --- | --- | --- |
| Keyword | interface | abstract class |
| Constructor | No | Yes |
| Instance variables | No | Yes |
| Abstract methods | Yes | Yes |
| Concrete methods | Yes | Yes |
| Multiple inheritance of type | Yes | No |
| Keyword to inherit | implements | extends |


```java
interface Flyable {
    void fly();
}

abstract class Animal {
    String name;

    abstract void sound();

    void sleep() {
        System.out.println("Sleeping");
    }
}
```

Use an interface when defining a common contract. Use an abstract class when related classes need shared state or implementation.
