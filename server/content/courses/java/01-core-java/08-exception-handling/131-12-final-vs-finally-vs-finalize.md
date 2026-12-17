---
{
  "schemaVersion": 1,
  "id": "java-core-java-exception-handling-12-final-vs-finally-vs-finalize",
  "slug": "12-final-vs-finally-vs-finalize",
  "title": "8.12 final vs finally vs finalize()",
  "order": 131,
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
## 8.12 final vs finally vs finalize()

| Feature | final | finally | finalize() |
|---|---|---|---|
| Type | Keyword | Block keyword | Method |
| Purpose | Restricts reassignment, overriding or inheritance | Cleanup during control flow | Historical object finalization |
| Used with | Variables, methods, classes | Exception handling | Object lifecycle |
| Recommended | Yes | Yes, when appropriate | No, deprecated for removal |

Use try-with-resources for resource cleanup.
