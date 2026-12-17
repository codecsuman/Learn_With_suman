---
{
  "schemaVersion": 1,
  "id": "java-core-java-object-oriented-programming-polymorphism",
  "slug": "polymorphism",
  "title": "11. Polymorphism",
  "order": 11,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Object-Oriented Programming"
  ],
  "role": "lesson",
  "topicGroup": "Object-Oriented Programming",
  "difficulty": "beginner"
}
---
## 11. Polymorphism

### 11.1 What is Polymorphism?

Polymorphism means having multiple forms.

It allows the same operation or method name to produce different behaviours depending on the arguments or actual object.

#### Real-world example

Consider a payment application.

A customer can pay using:

- UPI
- Credit card
- Debit card
- Cash

The operation is payment, but each payment method has a different implementation.

### 11.2 Types of Polymorphism

```mermaid
flowchart TD
    A["Polymorphism"] --> B["Compile-time polymorphism"]
    A --> C["Runtime polymorphism"]
    B --> D["Method overloading"]
    C --> E["Method overriding"]
```

| Compile-time polymorphism | Runtime polymorphism |
|---|---|
| Method overloading | Method overriding |
| Resolved using compile-time types | Implementation selected using actual object |
| Different parameter lists | Same overriding signature |
| Inheritance is optional | Requires a subtype relationship |
