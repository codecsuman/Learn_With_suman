---
{
  "schemaVersion": 1,
  "id": "java-core-java-exception-handling-exception-examples-partial-supplied-excerpt-a3eb25d9b8",
  "slug": "exception-examples-partial-supplied-excerpt",
  "title": "Exception examples (partial supplied excerpt)",
  "order": 89,
  "contentStatus": "draft",
  "published": false,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "reference",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 1,
  "sourceEndLine": 26,
  "sourceHeading": "Exception examples (partial supplied excerpt)",
  "sourceIncomplete": true
}
---
```java
int result = 10 / 0;
```

Example 2: NullPointerException

```java
String name = null;

System.out.println(name.length());
```

Example 3: ArrayIndexOutOfBoundsException

```java
int[] arr = {10, 20, 30};

System.out.println(arr[5]);
```

Valid indexes are 0, 1 and 2. Index 5 does not exist.
Example 4: NumberFormatException

```java
String str = "hello";

int num = Integer.parseInt(str);
```

Java cannot convert &quot;hello&quot; into an integer.

### 2.3 Checked vs unchecked exceptions


| Feature | Checked | Unchecked |
| --- | --- | --- |
| Compiler enforcement | Yes | No |
| Handling or declaration mandatory | Yes | No |
| Occurs during runtime | Yes | Yes |
| Typical cause | External or operational problems | Programming errors or invalid input |
| Example | IOException | NullPointerException |
| Inheritance | Usually extends Exception outside RuntimeException | RuntimeException or Error hierarchy |

Interview question: Can we handle unchecked exceptions using try-catch?

Answer: Yes. Handling is optional, not prohibited.
