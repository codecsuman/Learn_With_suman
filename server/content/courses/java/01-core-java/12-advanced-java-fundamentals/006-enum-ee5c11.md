---
{
  "schemaVersion": 1,
  "id": "java-core-java-advanced-java-fundamentals-enum-ee5c112883",
  "slug": "enum",
  "title": "Enum",
  "order": 6,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 3935,
  "sourceEndLine": 3990,
  "sourceHeading": "Enum"
}
---
### 12.6 Enum

An enum represents a fixed set of named constants.

```java
enum Day {

    MONDAY,
    TUESDAY,
    WEDNESDAY,
    THURSDAY,
    FRIDAY,
    SATURDAY,
    SUNDAY
}
```

Day day = Day.MONDAY;


```java
System.out.println(day);
```

Enum with fields and constructor

```java
enum OrderStatus {

    PENDING("Waiting for confirmation"),
    CONFIRMED("Order confirmed"),
    CANCELLED("Order cancelled");

    private final String description;

    OrderStatus(String description) {

        this.description = description;
    }

    public String getDescription() {

        return description;
    }
}
System.out.println(
```

    OrderStatus.PENDING.getDescription()
);
Important enum methods

| Method | Purpose |
| --- | --- |
| values() | Retrieve all enum constants |
| valueOf() | Convert exact name into constant |
| name() | Return declared name |
| ordinal() | Return declaration position |
| compareTo() | Compare declaration order |

Avoid persisting enum ordinals in databases because changing declaration order can change their meaning.
Real-world application

```java
enum WorkOrderStatus {

    CREATED,
    OPEN,
    ALLOCATED,
    COMPLETED,
    INVOICED,
    CLOSED
}
```

Enums are useful for representing fixed statuses in applications such as the SAInt CRM work order system you&#x27;ve been testing.
