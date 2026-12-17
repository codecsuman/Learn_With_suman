---
{
  "schemaVersion": 1,
  "id": "java-core-java-modern-java-features-date-and-time-api-d71b9d62ec",
  "slug": "date-and-time-api",
  "title": "Date and Time API",
  "order": 10,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 2855,
  "sourceEndLine": 2892,
  "sourceHeading": "Date and Time API"
}
---
### 10.10 Date and Time API

Java&#x27;s modern Date and Time API is located in the java.time package.

```java
import java.time.*;
import java.time.format.DateTimeFormatter;
```


| Class | Purpose |
| --- | --- |
| LocalDate | Date without time zone |
| LocalTime | Time without date or zone |
| LocalDateTime | Date and time without zone |
| ZonedDateTime | Date and time with zone |
| Instant | Point on UTC timeline |
| Duration | Time-based amount |
| Period | Date-based amount |
| DateTimeFormatter | Format and parse |


### Example

LocalDate date = LocalDate.of(2026, 12, 15);


```java
System.out.println(date.plusDays(10));

System.out.println(date.getDayOfWeek());
```

Formatting dates
DateTimeFormatter formatter =

```java
    DateTimeFormatter.ofPattern("dd-MM-yyyy");

System.out.println(date.format(formatter));
```

Output: 15-12-2026
Calculate date difference
LocalDate start = LocalDate.of(2026, 1, 1);
LocalDate end = LocalDate.of(2026, 3, 15);

Period period = Period.between(start, end);

System.out.println(period.getMonths()); // 2
System.out.println(period.getDays());   // 14
Time zones
ZonedDateTime indiaTime = ZonedDateTime.now(
    ZoneId.of(&quot;Asia/Kolkata&quot;)
);
Modern java.time value classes are generally immutable and thread-safe.
