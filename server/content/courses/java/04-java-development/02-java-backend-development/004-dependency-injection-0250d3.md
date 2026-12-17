---
{
  "schemaVersion": 1,
  "id": "java-java-development-java-backend-development-dependency-injection-0250d3bfca",
  "slug": "dependency-injection",
  "title": "Dependency injection",
  "order": 4,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 18929,
  "sourceEndLine": 18945,
  "sourceHeading": "Dependency Injection"
}
---
### 4. Dependency Injection

Dependency Injection means providing the dependencies an object needs instead of requiring that object to construct them itself.

```java
@Service
class EmployeeService {

    private final EmployeeRepository repository;

    public EmployeeService(EmployeeRepository repository) {
        this.repository = repository;
    }
}
```

This is constructor injection, which is generally preferred because it makes dependencies explicit and simplifies testing.


### Types:

- Constructor injection.
- Setter injection.
- Field injection.
