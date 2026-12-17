---
{
  "schemaVersion": 1,
  "id": "java-java-development-java-backend-development-hibernate-8aca13b9f0",
  "slug": "hibernate",
  "title": "Hibernate",
  "order": 7,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 18992,
  "sourceEndLine": 19044,
  "sourceHeading": "Hibernate"
}
---
### 7. Hibernate

Hibernate is an Object-Relational Mapping (ORM) framework.

It maps Java objects to relational database tables.
Java entity

Employee
- Long id
- String name
- BigDecimal salary
SQL table

employees
- id BIGINT
- name VARCHAR
- salary DECIMAL

### Entity example:


```java
@Entity
@Table(name = "employees")
public class Employee {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    private BigDecimal salary;

    protected Employee() {
    }

    public Employee(String name, BigDecimal salary) {
        this.name = name;
        this.salary = salary;
    }

    // Getters and setters
}
```


### Learn:

- JPA and Hibernate differences.
- Entity lifecycle.
- Persistence context.
- Dirty checking.
- Lazy and eager fetching.
- One-to-one relationships.
- One-to-many relationships.
- Many-to-many relationships.
- Cascading.
- JPQL.
- N+1 query problem.
- First-level and second-level caching.
- Optimistic and pessimistic locking.
