---
{
  "schemaVersion": 1,
  "id": "java-java-development-java-backend-development-global-exception-handling-e47e5634b4",
  "slug": "global-exception-handling",
  "title": "Global exception handling",
  "order": 11,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 19122,
  "sourceEndLine": 19148,
  "sourceHeading": "Global exception handling"
}
---
### 11. Global exception handling

Instead of writing try-catch blocks in every controller, use centralized exception handling.
class EmployeeNotFoundException
        extends RuntimeException {

    EmployeeNotFoundException(String message) {
        super(message);
    }
}

```java
@RestControllerAdvice
class GlobalExceptionHandler {

    @ExceptionHandler(EmployeeNotFoundException.class)
    ResponseEntity<Map<String, String>> handleNotFound(
            EmployeeNotFoundException exception) {

        return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(Map.of(
                    "message", exception.getMessage()
                ));
    }
}
```


### Example response:

{
  &quot;message&quot;: &quot;Employee not found&quot;
}
Learn to handle validation errors, conflicts, database failures and unexpected server exceptions without exposing sensitive internal details.
