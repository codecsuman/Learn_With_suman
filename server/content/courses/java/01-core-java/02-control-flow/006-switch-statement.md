---
{
  "schemaVersion": 1,
  "id": "java-core-java-control-flow-switch-statement",
  "slug": "switch-statement",
  "title": "6. Switch Statement",
  "order": 6,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Control Flow"
  ],
  "role": "lesson",
  "topicGroup": "Control Flow",
  "difficulty": "beginner"
}
---
## 6. Switch Statement

### 6.1 What is a switch statement?

A switch statement selects a block of code based on the value of an expression.

It is particularly useful when comparing a variable against several predefined values.

Common applications include the following.

- Menu-driven applications
- Calculator programs
- Days of the week
- Traffic light systems
- Order status management
- User role management

### 6.2 Syntax

```java
switch (expression) {

    case value1:
        // Statements
        break;

    case value2:
        // Statements
        break;

    case value3:
        // Statements
        break;

    default:
        // Statements
}
```

#### Important keywords

| Keyword | Purpose |
|---|---|
| `switch` | Evaluates the selector expression |
| `case` | Defines a possible matching value |
| `break` | Exits the switch statement |
| `default` | Executes when no case matches |

### 6.3 Example — Day of the Week

```java
public class Main {
    public static void main(String[] args) {

        int day = 3;

        switch (day) {

            case 1:
                System.out.println("Monday");
                break;

            case 2:
                System.out.println("Tuesday");
                break;

            case 3:
                System.out.println("Wednesday");
                break;

            case 4:
                System.out.println("Thursday");
                break;

            case 5:
                System.out.println("Friday");
                break;

            case 6:
                System.out.println("Saturday");
                break;

            case 7:
                System.out.println("Sunday");
                break;

            default:
                System.out.println("Invalid day");
        }
    }
}
```

#### Output

```text
Wednesday
```

#### Dry Run

| Operation | Result |
|---|---|
| Evaluate day | 3 |
| Matching case | case 3 |
| Execute statement | Wednesday |
| Execute break | Exit switch |

### 6.4 What Happens Without Break?

This is known as **fall-through**.

```java
public class Main {
    public static void main(String[] args) {

        int number = 2;

        switch (number) {

            case 1:
                System.out.println("One");

            case 2:
                System.out.println("Two");

            case 3:
                System.out.println("Three");

            default:
                System.out.println("Default");
        }
    }
}
```

#### Output

```text
Two
Three
Default
```

#### Why does this happen?

Java finds the matching `case 2` and starts executing statements from that position.

Since there is no `break`, execution continues through the following case blocks until the switch ends.

### 6.5 Grouping Multiple Cases

```java
int day = 6;

switch (day) {

    case 1:
    case 2:
    case 3:
    case 4:
    case 5:
        System.out.println("Weekday");
        break;

    case 6:
    case 7:
        System.out.println("Weekend");
        break;

    default:
        System.out.println("Invalid day");
}
```

#### Output

```text
Weekend
```

### 6.6 Switch With String

```java
public class Main {
    public static void main(String[] args) {

        String role = "Admin";

        switch (role) {

            case "Admin":
                System.out.println("Full access");
                break;

            case "Manager":
                System.out.println("Management access");
                break;

            case "User":
                System.out.println("Limited access");
                break;

            default:
                System.out.println("Unknown role");
        }
    }
}
```

#### Output

```text
Full access
```

String matching is case-sensitive.

```java
"Admin"
"admin"
"ADMIN"
```

All three are different String values.

### 6.7 Switch Supported Data Types

For traditional constant-based switch statements, commonly supported types include the following.

| Data Type | Supported |
|---|---|
| byte | Yes |
| short | Yes |
| int | Yes |
| char | Yes |
| String | Yes |
| enum | Yes |
| Integer | Yes |
| Character | Yes |
| Byte | Yes |
| Short | Yes |
| long | No in traditional Java switch |
| float | No in traditional Java switch |
| double | No in traditional Java switch |
| boolean | No in traditional Java switch |

Modern Java also supports pattern matching for switch. Some newer Java versions provide additional primitive support as a preview feature.

### 6.8 Modern Switch Expression — Java 14+

Modern switch expressions allow us to return a value directly.

```java
public class Main {
    public static void main(String[] args) {

        int day = 3;

        String result = switch (day) {

            case 1 -> "Monday";
            case 2 -> "Tuesday";
            case 3 -> "Wednesday";
            case 4 -> "Thursday";
            case 5 -> "Friday";
            case 6 -> "Saturday";
            case 7 -> "Sunday";
            default -> "Invalid day";
        };

        System.out.println(result);
    }
}
```

#### Output

```text
Wednesday
```

#### Advantages

- Cleaner syntax.
- No explicit `break` required with arrow cases.
- Prevents accidental fall-through.
- Can directly assign a result to a variable.

#### Multiple values in modern switch

```java
int day = 7;

String result = switch (day) {

    case 1, 2, 3, 4, 5 -> "Weekday";
    case 6, 7 -> "Weekend";
    default -> "Invalid";
};

System.out.println(result);
```

#### Output

```text
Weekend
```

### 6.9 Yield Keyword

The `yield` keyword returns a value from a block inside a switch expression.

```java
int number = 2;

int result = switch (number) {

    case 1 -> 10;

    case 2 -> {
        int value = 20;
        yield value * 2;
    }

    default -> 0;
};

System.out.println(result);
```

#### Output

```text
40
```

### 6.10 If-Else vs Switch

| Feature | If-Else | Switch |
|---|---|---|
| Range checking | Easy | Traditional cases use exact values |
| Multiple conditions | Supported | More limited with traditional cases |
| Logical operators | Supported | Available in modern guarded patterns |
| Exact value matching | Supported | Particularly suitable |
| Readability | Good for complex conditions | Good for predefined choices |
| Fall-through | No | Possible with traditional cases |
| Performance | Depends on conditions | Depends on implementation |
