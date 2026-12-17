---
{
  "schemaVersion": 1,
  "id": "java-core-java-exception-handling-can-we-catch-multiple-exceptions-in-a-single--54b41ee1f4",
  "slug": "can-we-catch-multiple-exceptions-in-a-single-catch-block",
  "title": "Can we catch multiple exceptions in a single catch block?",
  "order": 85,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 1457,
  "sourceEndLine": 1462,
  "sourceHeading": "Can we catch multiple exceptions in a single catch block?"
}
---
### 37. Can we catch multiple exceptions in a single catch block?


Yes.

```java
catch (IOException | SQLException e) {

}
```
