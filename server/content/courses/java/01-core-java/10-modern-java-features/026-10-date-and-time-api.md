---
{
  "schemaVersion": 1,
  "id": "java-core-java-modern-java-features-10-date-and-time-api",
  "slug": "10-date-and-time-api",
  "title": "10.10 Date and Time API",
  "order": 26,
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
## 10.10 Date and Time API

Java 8 introduced the `java.time` package for working with dates, times, time zones and durations.

Its main date and time classes are immutable and thread-safe.

```java
import java.time.*;
import java.time.format.DateTimeFormatter;
```

### Important classes

| Class | Purpose |
|---|---|
| LocalDate | Date without time |
| LocalTime | Time without date |
| LocalDateTime | Date and time without zone |
| ZonedDateTime | Date and time with time zone |
| Instant | A point on the timeline |
| Period | Date-based difference |
| Duration | Time-based difference |
| DateTimeFormatter | Formatting and parsing |

### Current date and time

```java
LocalDate date = LocalDate.now();

LocalTime time = LocalTime.now();

LocalDateTime dateTime = LocalDateTime.now();

System.out.println(date);
System.out.println(time);
System.out.println(dateTime);
```

### Create a specific date

```java
LocalDate date = LocalDate.of(2026, 12, 17);

System.out.println(date);
```

**Output**

```text
2026-12-17
```

### Add and subtract dates

```java
LocalDate date = LocalDate.of(2026, 12, 17);

System.out.println(date.plusDays(10));

System.out.println(date.minusMonths(2));

System.out.println(date.plusYears(1));
```

**Output**

```text
2026-12-27
2026-10-17
2027-12-17
```

### Date formatting

```java
LocalDate date = LocalDate.of(2026, 12, 17);

DateTimeFormatter formatter =
    DateTimeFormatter.ofPattern("dd-MM-yyyy");

System.out.println(date.format(formatter));
```

**Output**

```text
17-12-2026
```

### Calculate age

```java
LocalDate birthDate = LocalDate.of(2003, 5, 10);

LocalDate referenceDate = LocalDate.of(2026, 12, 17);

int age = Period.between(
    birthDate, referenceDate
).getYears();

System.out.println(age);
```

**Output**

```text
23
```

### Work with time zones

```java
ZonedDateTime indiaTime = ZonedDateTime.now(
    ZoneId.of("Asia/Kolkata")
);

System.out.println(indiaTime);
```

### Period vs Duration

| Period | Duration |
|---|---|
| Date-based | Time-based |
| Years, months and days | Seconds and nanoseconds |
| Useful for age calculation | Useful for elapsed time |
