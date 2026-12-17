---
{
  "schemaVersion": 1,
  "id": "java-core-java-strings-9-string-formatting",
  "slug": "9-string-formatting",
  "title": "7.9 String Formatting",
  "order": 9,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Strings"
  ],
  "role": "lesson",
  "topicGroup": "Strings",
  "difficulty": "intermediate"
}
---
## 7.9 String Formatting

String formatting helps display data in a structured format.

### 1. String.format()

```java
String name = "Suman";
int age = 22;

String result = String.format(
    "My name is %s and I am %d years old.",
    name, age
);

System.out.println(result);
```

**Output**

```text
My name is Suman and I am 22 years old.
```

### 2. System.out.printf()

```java
double price = 125.6789;

System.out.printf("Price = %.2f", price);
```

**Output** (with a decimal-point locale)

```text
Price = 125.68
```

### Formatting Specifiers

| Specifier | Purpose |
|---|---|
| `%s` | String |
| `%d` | Decimal integer |
| `%f` | Floating-point number |
| `%.2f` | Two decimal places |
| `%c` | Character |
| `%b` | Boolean |
| `%x` | Hexadecimal |
| `%o` | Octal |
| `%n` | Platform-specific newline |
| `%05d` | Integer padded with zeros |
| `%-10s` | Left-aligned text |
| `%%` | Percentage symbol |

### 3. formatted() Method — Java 15+

```java
String result = "Welcome %s".formatted("Suman");

System.out.println(result);
```

**Output**

```text
Welcome Suman
```

### 4. Table Formatting

```java
System.out.printf("%-12s %5s%n", "Name", "Marks");
System.out.printf("%-12s %5d%n", "Suman", 90);
System.out.printf("%-12s %5d%n", "Rahul", 85);
```

**Output**

```text
Name         Marks
Suman           90
Rahul           85
```
