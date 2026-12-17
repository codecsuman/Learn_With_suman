---
{
  "schemaVersion": 1,
  "id": "java-core-java-exception-handling-11-important-exception-methods",
  "slug": "11-important-exception-methods",
  "title": "8.11 Important Exception Methods",
  "order": 130,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Exception Handling"
  ],
  "role": "lesson",
  "topicGroup": "Exception Handling",
  "difficulty": "intermediate"
}
---
## 8.11 Important Exception Methods

| Method | Purpose |
|---|---|
| `getMessage()` | Returns exception message |
| `printStackTrace()` | Prints exception and call stack |
| `toString()` | Returns exception type and message |
| `getCause()` | Returns underlying cause |
| `getStackTrace()` | Returns stack trace elements |
| `getSuppressed()` | Returns suppressed exceptions |

```java
try {

    int a = 10;
    int b = 0;

    System.out.println(a / b);

} catch (ArithmeticException e) {

    System.out.println(e.getMessage());

    System.out.println(e.toString());

    e.printStackTrace();
}
```
