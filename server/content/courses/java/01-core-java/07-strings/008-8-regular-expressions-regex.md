---
{
  "schemaVersion": 1,
  "id": "java-core-java-strings-8-regular-expressions-regex",
  "slug": "8-regular-expressions-regex",
  "title": "7.8 Regular Expressions (Regex)",
  "order": 8,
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
## 7.8 Regular Expressions (Regex)

### What is Regex?

A regular expression is a pattern used to search, validate, extract or replace text.

### Real-World Applications

- Email validation
- Mobile number validation
- Password validation
- Searching text
- Removing special characters
- Extracting numbers
- Form validation

### Important Regex Symbols

| Pattern | Meaning |
|---|---|
| `.` | Any character except line terminators by default |
| `[abc]` | a, b or c |
| `[^abc]` | Any character except a, b or c |
| `[a-z]` | Lowercase English letters |
| `[A-Z]` | Uppercase English letters |
| `[0-9]` | Digits |
| `\d` | Digit |
| `\D` | Non-digit |
| `\w` | Word character |
| `\s` | Whitespace |
| `\S` | Non-whitespace |
| `*` | Zero or more |
| `+` | One or more |
| `?` | Zero or one |
| `{n}` | Exactly n occurrences |
| `{n,m}` | Between n and m occurrences |
| `^` | Beginning anchor |
| `$` | Ending anchor |
| `\|` | Literal pipe character |
| `()` | Grouping |

Java String literals require backslashes to be escaped. For example, regex `\d` is written as `"\\d"`.

### Example 1 — Check Only Numbers

```java
String s = "123456";

System.out.println(s.matches("\\d+"));
```

**Output**

```text
true
```

### Example 2 — Validate a 10-Digit Indian Mobile Number Format

```java
String mobile = "9876543210";

boolean valid = mobile.matches("[6-9]\\d{9}");

System.out.println(valid);
```

**Output**

```text
true
```

#### Explanation

- `[6-9]` matches the first digit.
- `\\d` matches a digit.
- `{9}` requires nine additional digits.
- `matches()` checks the entire input.

### Example 3 — Basic Email Format Validation

```java
String email = "suman@gmail.com";

String regex =
    "^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$";

System.out.println(email.matches(regex));
```

**Output**

```text
true
```

This is a basic learning example. It cannot verify whether an email address exists or handle every valid email format.

### Example 4 — Remove Special Characters

```java
String s = "Ja@va#123!";

String result = s.replaceAll("[^a-zA-Z0-9]", "");

System.out.println(result);
```

**Output**

```text
Java123
```

### Example 5 — Extract Numbers Using Pattern and Matcher

```java
import java.util.regex.Pattern;
import java.util.regex.Matcher;

public class Main {
    public static void main(String[] args) {

        String text = "Java 21 and Java 17";

        Pattern pattern = Pattern.compile("\\d+");

        Matcher matcher = pattern.matcher(text);

        while (matcher.find()) {
            System.out.println(matcher.group());
        }
    }
}
```

**Output**

```text
21
17
```

| Method | Purpose |
|---|---|
| `compile()` | Compiles a regex pattern |
| `matcher()` | Creates a matcher for input |
| `find()` | Searches for the next match |
| `matches()` | Checks the entire input region |
| `group()` | Returns matched text |
