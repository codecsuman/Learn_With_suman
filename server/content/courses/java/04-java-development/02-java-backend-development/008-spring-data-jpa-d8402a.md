---
{
  "schemaVersion": 1,
  "id": "java-java-development-java-backend-development-spring-data-jpa-d8402aac2b",
  "slug": "spring-data-jpa",
  "title": "Spring Data JPA",
  "order": 8,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 19045,
  "sourceEndLine": 19061,
  "sourceHeading": "Spring Data JPA"
}
---
### 8. Spring Data JPA

Spring Data JPA simplifies database access by providing repository abstractions.
public interface EmployeeRepository
        extends JpaRepository&lt;Employee, Long&gt; {


```java
    List<Employee> findByName(String name);

    List<Employee> findBySalaryGreaterThan(
            BigDecimal salary);
}
```


### Common repository methods:


```java
repository.save(employee);
repository.findAll();
repository.findById(1L);
repository.existsById(1L);
repository.deleteById(1L);
repository.count();
```
