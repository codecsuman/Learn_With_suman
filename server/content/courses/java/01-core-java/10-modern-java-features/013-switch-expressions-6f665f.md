---
{
  "schemaVersion": 1,
  "id": "java-core-java-modern-java-features-switch-expressions-6f665f6b7a",
  "slug": "switch-expressions",
  "title": "Switch expressions",
  "order": 13,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 2963,
  "sourceEndLine": 3008,
  "sourceHeading": "Switch Expressions"
}
---
### 10.13 Switch Expressions

Modern switch expressions can return values.
Traditional switch

```java
String day;

switch (number) {

    case 1:
        day = "Monday";
        break;

    case 2:
        day = "Tuesday";
        break;

    default:
        day = "Invalid";
}
```

Modern switch expression

```java
String day = switch (number) {

    case 1 -> "Monday";
    case 2 -> "Tuesday";
    default -> "Invalid";
};
```

Multiple case values

```java
String type = switch (day) {

    case "Saturday", "Sunday" -> "Weekend";

    default -> "Weekday";
};
```

Yield keyword
When a switch expression case uses a block, yield can return the case&#x27;s resulting value.

```java
int value = switch (number) {

    case 1 -> 10;

    case 2 -> {
        int result = 20 * 2;
        yield result;
    }

    default -> 0;
};
```

Arrow-style cases do not fall through like traditional colon-style cases.
