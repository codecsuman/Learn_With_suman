---
{
  "schemaVersion": 1,
  "id": "java-core-java-basic-java-programming-questions-leap-year",
  "slug": "leap-year",
  "title": "15. Leap Year",
  "order": 16,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Programming Questions"
  ],
  "role": "lesson",
  "topicGroup": "Basic Java Programming Questions",
  "difficulty": "intermediate"
}
---
## 15. Leap Year

### 15.1 Concept

A leap year contains 366 days, with 29 days in February.

A normal year contains 365 days.

#### Gregorian Calendar Rules

A year is a leap year if either of these conditions is satisfied.

- It is divisible by 400.
- It is divisible by 4 and is not divisible by 100.

### 15.2 Examples

| Year | Divisible by 4 | Divisible by 100 | Divisible by 400 | Leap Year |
|---|---|---|---|---|
| 2024 | Yes | No | No | Yes |
| 2025 | No | No | No | No |
| 1900 | Yes | Yes | No | No |
| 2000 | Yes | Yes | Yes | Yes |
| 2100 | Yes | Yes | No | No |
| 2400 | Yes | Yes | Yes | Yes |

### 15.3 Java Program

```java
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Enter a year: ");
        int year = sc.nextInt();

        if ((year % 400 == 0) ||
            (year % 4 == 0 && year % 100 != 0)) {

            System.out.println("Leap Year");

        } else {

            System.out.println("Not a Leap Year");
        }

        sc.close();
    }
}
```

### 15.4 Code Explanation

```java
year % 400 == 0
```

Checks whether the year is divisible by 400.

```java
year % 4 == 0 && year % 100 != 0
```

Checks whether the year is divisible by 4 while excluding ordinary century years.

```java
||
```

Logical OR means at least one of the two conditions must be true.

### 15.5 Dry Run

Consider `year = 1900`.

```text
1900 % 400 == 0 → false

1900 % 4 == 0 → true

1900 % 100 != 0 → false
```

Final condition:

```text
false || (true && false)

false || false

false
```

**Output**

```text
Not a Leap Year
```

### 15.6 Complexity

- Time Complexity – **O(1)**
- Space Complexity – **O(1)**
