---
{
  "schemaVersion": 1,
  "id": "java-placement-computer-science-fundamentals-sql-joins-7adf50d70d",
  "slug": "joins",
  "title": "Joins",
  "order": 22,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 19478,
  "sourceEndLine": 19489,
  "sourceHeading": "Joins"
}
---
### 2. Joins


### Find employees with their department names:


```sql
SELECT e.name, d.name AS department
FROM employees e
INNER JOIN departments d
ON e.department_id = d.id;
```


### Find employees without departments:


```sql
SELECT e.*
FROM employees e
LEFT JOIN departments d
ON e.department_id = d.id
WHERE d.id IS NULL;
```
