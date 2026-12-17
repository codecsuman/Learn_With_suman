---
{
  "schemaVersion": 1,
  "id": "java-core-java-modern-java-features-13-switch-expressions",
  "slug": "13-switch-expressions",
  "title": "10.13 Switch Expressions",
  "order": 29,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Modern Java"
  ],
  "role": "lesson",
  "topicGroup": "Modern Java Features",
  "difficulty": "intermediate"
}
---
## 10.13 Switch Expressions

Switch expressions allow a switch to return a value.

### Traditional switch

```java
int day = 2;

String result;

switch (day) {

    case 1:
        result = "Monday";
        break;

    case 2:
        result = "Tuesday";
        break;

    default:
        result = "Invalid";
}
```

### Modern switch expression

```java
int day = 2;

String result = switch (day) {

    case 1 -> "Monday";
    case 2 -> "Tuesday";
    case 3 -> "Wednesday";

    default -> "Invalid";
};

System.out.println(result);
```

**Output**

```text
Tuesday
```

### Multiple cases

```java
int day = 6;

String result = switch (day) {

    case 1, 2, 3, 4, 5 -> "Weekday";

    case 6, 7 -> "Weekend";

    default -> "Invalid";
};
```

### Yield keyword

`yield` returns a value from a block inside a switch expression.

```java
int number = 5;

int result = switch (number) {

    case 5 -> {
        int square = number * number;
        yield square;
    }

    default -> 0;
};

System.out.println(result);
```

**Output**

```text
25
```
