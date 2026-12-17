---
{
  "schemaVersion": 1,
  "id": "java-core-java-modern-java-features-sealed-classes-98ef09b734",
  "slug": "sealed-classes",
  "title": "Sealed classes",
  "order": 12,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 2945,
  "sourceEndLine": 2962,
  "sourceHeading": "Sealed Classes"
}
---
### 10.12 Sealed Classes

Sealed classes restrict which classes are permitted to extend them.
sealed abstract class Payment
    permits CardPayment, UpiPayment {
}


```java
final class CardPayment extends Payment {
}

final class UpiPayment extends Payment {
}
```

A direct subclass of a sealed class must be declared final, sealed or non-sealed, subject to the applicable inheritance rules.

| Keyword | Meaning |
| --- | --- |
| sealed | Restricts permitted subclasses |
| permits | Lists permitted subclasses |
| final | Prevents further inheritance |
| non-sealed | Reopens inheritance |

Useful in payment systems, event types, domain models and controlled class hierarchies.
