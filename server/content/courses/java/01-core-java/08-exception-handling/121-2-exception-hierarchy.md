---
{
  "schemaVersion": 1,
  "id": "java-core-java-exception-handling-2-exception-hierarchy",
  "slug": "2-exception-hierarchy",
  "title": "8.2 Exception Hierarchy",
  "order": 121,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Exception Handling"
  ],
  "role": "lesson",
  "topicGroup": "Exception Handling",
  "difficulty": "beginner"
}
---
## 8.2 Exception Hierarchy

```mermaid
flowchart TD
    A["Object"] --> B["Throwable"]
    B --> C["Error"]
    B --> D["Exception"]
    C --> E["OutOfMemoryError"]
    C --> F["StackOverflowError"]
    D --> G["RuntimeException"]
    D --> H["IOException"]
    D --> I["SQLException"]
    G --> J["ArithmeticException"]
    G --> K["NullPointerException"]
    G --> L["IndexOutOfBoundsException"]
    G --> M["NumberFormatException via IllegalArgumentException"]
```

### Important Classes

| Class | Description |
|---|---|
| Throwable | Parent class of Java exceptions and errors |
| Error | Serious runtime or JVM-level problems |
| Exception | Conditions applications may handle |
| RuntimeException | Parent of many unchecked exceptions |
| IOException | Input/output failures |
| SQLException | Database-related failures |
