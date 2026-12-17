---
{
  "schemaVersion": 1,
  "id": "java-placement-computer-science-fundamentals-sql-crud-operations-cb38b9e4dc",
  "slug": "crud-operations",
  "title": "CRUD operations",
  "order": 21,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 19468,
  "sourceEndLine": 19477,
  "sourceHeading": "CRUD operations"
}
---
### 1. CRUD operations


```sql
INSERT INTO employees(id, name, salary)
VALUES (1, 'Rahul', 30000);
```


```sql
SELECT * FROM employees;
```


```sql
UPDATE employees
SET salary = 40000
WHERE id = 1;
```


```sql
DELETE FROM employees
WHERE id = 1;
```

Also practise DISTINCT, WHERE, ORDER BY, LIMIT, OFFSET, LIKE, IN, BETWEEN, IS NULL and CASE.
