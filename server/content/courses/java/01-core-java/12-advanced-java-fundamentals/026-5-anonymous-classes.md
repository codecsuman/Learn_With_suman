---
{
  "schemaVersion": 1,
  "id": "java-core-java-advanced-java-fundamentals-5-anonymous-classes",
  "slug": "5-anonymous-classes",
  "title": "12.5 Anonymous Classes",
  "order": 26,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Advanced Java"
  ],
  "role": "lesson",
  "topicGroup": "Advanced Java Fundamentals",
  "difficulty": "beginner"
}
---
## 12.5 Anonymous Classes

An anonymous class is an unnamed class declared and instantiated in a single expression.

### Example

```java
interface Greeting {

    void sayHello();
}

public class Main {

    public static void main(String[] args) {

        Greeting greeting = new Greeting() {

            @Override
            public void sayHello() {
                System.out.println("Hello Java");
            }
        };

        greeting.sayHello();
    }
}
```

### Anonymous class vs Lambda

| Anonymous class | Lambda |
|---|---|
| More verbose | Concise |
| Can extend a class | Requires a functional interface |
| Can implement multiple abstract methods | Implements one functional method |
| Has its own `this` | Uses enclosing `this` |
| Can declare instance fields | Cannot declare instance fields of its own |
