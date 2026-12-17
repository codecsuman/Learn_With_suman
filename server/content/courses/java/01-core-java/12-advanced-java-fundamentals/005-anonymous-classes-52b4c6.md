---
{
  "schemaVersion": 1,
  "id": "java-core-java-advanced-java-fundamentals-anonymous-classes-52b4c69d7d",
  "slug": "anonymous-classes",
  "title": "Anonymous classes",
  "order": 5,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 3901,
  "sourceEndLine": 3934,
  "sourceHeading": "Anonymous Classes"
}
---
### 12.5 Anonymous Classes

An anonymous class is a class without an explicit name, declared and instantiated in one expression.

```java
interface Animal {

    void sound();
}
```

Animal animal = new Animal() {


```java
    @Override
    public void sound() {

        System.out.println("Dog barking");
    }
};

animal.sound();
```

Anonymous Thread
Thread t = new Thread() {


```java
    @Override
    public void run() {

        System.out.println("Thread running");
    }
};

t.start();
```

Anonymous class vs Lambda

| Anonymous class | Lambda |
| --- | --- |
| Creates an anonymous class instance | Implements functional interface behavior |
| Can extend a class or implement an interface | Requires a functional interface target |
| Can declare additional members | Cannot declare ordinary class members |
| this refers to anonymous class object | this refers to enclosing context |

Lambdas are generally preferred for simple functional interface implementations.
