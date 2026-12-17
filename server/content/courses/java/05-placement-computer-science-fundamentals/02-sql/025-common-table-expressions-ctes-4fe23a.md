---
{
  "schemaVersion": 1,
  "id": "java-placement-computer-science-fundamentals-sql-common-table-expressions-ctes-4fe23a45b5",
  "slug": "common-table-expressions-ctes",
  "title": "Common Table Expressions (CTEs)",
  "order": 25,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 19519,
  "sourceEndLine": 19527,
  "sourceHeading": "Common Table Expressions (CTEs)"
}
---
### 5. Common Table Expressions (CTEs)


```sql
WITH HighSalary AS (
    SELECT name, salary
    FROM employees
    WHERE salary > 50000
)
SELECT *
FROM HighSalary;
```

Learn multiple CTEs, recursive CTEs and when to use a CTE instead of a subquery.
