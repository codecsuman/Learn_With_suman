---
{
  "schemaVersion": 1,
  "id": "java-placement-computer-science-fundamentals-sql-subqueries-c344995415",
  "slug": "subqueries",
  "title": "Subqueries",
  "order": 23,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 19490,
  "sourceEndLine": 19504,
  "sourceHeading": "Subqueries"
}
---
### 3. Subqueries


### Find employees earning more than the company average:


```sql
SELECT name, salary
FROM employees
WHERE salary > (
    SELECT AVG(salary)
    FROM employees
);
```


### Find the second-highest distinct salary:


```sql
SELECT MAX(salary) AS second_highest_salary
FROM employees
WHERE salary < (
    SELECT MAX(salary)
    FROM employees
);
```
