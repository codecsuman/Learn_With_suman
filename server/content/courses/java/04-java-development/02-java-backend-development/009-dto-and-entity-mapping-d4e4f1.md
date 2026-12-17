---
{
  "schemaVersion": 1,
  "id": "java-java-development-java-backend-development-dto-and-entity-mapping-d4e4f10118",
  "slug": "dto-and-entity-mapping",
  "title": "DTO and entity mapping",
  "order": 9,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 19062,
  "sourceEndLine": 19086,
  "sourceHeading": "DTO and entity mapping"
}
---
### 9. DTO and entity mapping

DTO stands for Data Transfer Object.

Entities represent persistence state. DTOs represent data that an API receives or returns.

```java
public record EmployeeResponse(
        Long id,
        String name,
```

        BigDecimal salary
) {}

### Mapping:

EmployeeResponse toResponse(Employee employee) {


```java
    return new EmployeeResponse(
            employee.getId(),
            employee.getName(),
            employee.getSalary()
    );
}
```


### Reasons to use DTOs:

- Avoid unnecessary database field exposure.
- Control API structure.
- Separate API and persistence models.
- Simplify validation.
- Avoid unwanted serialization of entity relationships.
Practise manual mapping first, then learn MapStruct.
