---
{
  "schemaVersion": 1,
  "id": "java-java-technical-interview-preparation-frequently-as-does-java-support-multiple-inheritance-ae4b77915e",
  "slug": "does-java-support-multiple-inheritance",
  "title": "Does Java support multiple inheritance?",
  "order": 7,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 17890,
  "sourceEndLine": 17913,
  "sourceHeading": "Does Java support multiple inheritance?"
}
---
### 7. Does Java support multiple inheritance?

Java does not allow a class to extend multiple classes.

```java
// Invalid Java
class C extends A, B {
}
```

However, a class can implement multiple interfaces.

```java
interface A {
    void methodA();
}

interface B {
    void methodB();
}

class C implements A, B {
    public void methodA() {
        System.out.println("A");
    }

    public void methodB() {
        System.out.println("B");
    }
}
```

Java avoids ambiguity associated with multiple class inheritance. Conflicting default interface methods must be explicitly resolved.
