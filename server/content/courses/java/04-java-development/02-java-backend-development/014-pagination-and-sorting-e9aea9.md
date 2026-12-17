---
{
  "schemaVersion": 1,
  "id": "java-java-development-java-backend-development-pagination-and-sorting-e9aea96497",
  "slug": "pagination-and-sorting",
  "title": "Pagination and sorting",
  "order": 14,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 19199,
  "sourceEndLine": 19223,
  "sourceHeading": "Pagination and sorting"
}
---
### 14. Pagination and sorting

Instead of returning thousands of database records, return a limited number per request.
GET /api/employees?page=0&amp;size=10&amp;sort=salary,desc

```java
@GetMapping
public Page<EmployeeResponse> getEmployees(
        Pageable pageable) {

    return repository.findAll(pageable)
            .map(this::toResponse);
}
```


### Example response:

{
  &quot;content&quot;: [
    {
      &quot;id&quot;: 1,
      &quot;name&quot;: &quot;Rahul&quot;,
      &quot;salary&quot;: 50000
    }
  ],
  &quot;totalElements&quot;: 100,
  &quot;totalPages&quot;: 10,
  &quot;size&quot;: 10,
  &quot;number&quot;: 0
}
Learn offset pagination, cursor pagination, page size limits, filters and sorting.
