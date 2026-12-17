---
{
  "schemaVersion": 1,
  "id": "java-java-development-java-backend-development-input-validation-a84c5b09cf",
  "slug": "input-validation",
  "title": "Input validation",
  "order": 10,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 19087,
  "sourceEndLine": 19121,
  "sourceHeading": "Input validation"
}
---
### 10. Input validation

Use Jakarta Bean Validation to validate incoming data.

```java
public record EmployeeRequest(

    @NotBlank
    @Size(max = 100)
    String name,

    @NotNull
    @Positive
```

    BigDecimal salary

) {}

### Controller:


```java
@PostMapping
public ResponseEntity<EmployeeResponse> create(
        @Valid @RequestBody EmployeeRequest request) {

    EmployeeResponse result = service.create(request);

    return ResponseEntity.status(HttpStatus.CREATED)
                         .body(result);
}
```


### Important annotations:

- @NotNull
- @NotBlank
- @NotEmpty
- @Size
- @Min
- @Max
- @Positive
- @Email
- @Pattern
- @Valid
Remember that business rules and authorization must also be enforced on the server.
