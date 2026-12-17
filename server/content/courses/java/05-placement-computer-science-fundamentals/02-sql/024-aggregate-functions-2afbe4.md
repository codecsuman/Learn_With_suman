---
{
  "schemaVersion": 1,
  "id": "java-placement-computer-science-fundamentals-sql-aggregate-functions-2afbe450d4",
  "slug": "aggregate-functions",
  "title": "Aggregate functions",
  "order": 24,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 19505,
  "sourceEndLine": 19518,
  "sourceHeading": "Aggregate functions"
}
---
### 4. Aggregate functions


| Function | Purpose |
| --- | --- |
| COUNT() | Count records or non-null values |
| SUM() | Calculate total |
| AVG() | Calculate average |
| MIN() | Find minimum |
| MAX() | Find maximum |


```sql
SELECT department_id,
       COUNT(*) AS total_employees,
       AVG(salary) AS average_salary
FROM employees
GROUP BY department_id
HAVING COUNT(*) > 5;
```

WHERE vs HAVING: WHERE filters rows before grouping; HAVING filters groups after aggregation.
