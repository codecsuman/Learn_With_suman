---
{
  "schemaVersion": 1,
  "id": "java-placement-computer-science-fundamentals-sql-window-functions-6a259a76ac",
  "slug": "window-functions",
  "title": "Window functions",
  "order": 26,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 19528,
  "sourceEndLine": 19586,
  "sourceHeading": "Window functions"
}
---
### 6. Window functions

Window functions perform calculations across related rows without collapsing those rows into a single group.

```sql
SELECT name,
       salary,
       DENSE_RANK() OVER (
           ORDER BY salary DESC
       ) AS salary_rank
FROM employees;
```


| Employee | Salary | ROW_NUMBER | RANK | DENSE_RANK |
| --- | --- | --- | --- | --- |
| Rahul | 90000 | 1 | 1 | 1 |
| Priya | 80000 | 2 | 2 | 2 |
| Amit | 80000 | 3 | 2 | 2 |
| Suman | 70000 | 4 | 4 | 3 |


### Find the highest-paid employee or employees in every department:


```sql
WITH RankedEmployees AS (

    SELECT *,
           DENSE_RANK() OVER (
               PARTITION BY department_id
               ORDER BY salary DESC
           ) AS salary_rank

    FROM employees
)

SELECT *
FROM RankedEmployees
WHERE salary_rank = 1;
```


### Important window functions:

- ROW_NUMBER()
- RANK()
- DENSE_RANK()
- LEAD()
- LAG()
- FIRST_VALUE()
- SUM() OVER()
- AVG() OVER()
SQL placement practice questions

| Question | LeetCode |
| --- | --- |
| Combine Two Tables | 175 |
| Second Highest Salary | 176 |
| Nth Highest Salary | 177 |
| Rank Scores | 178 |
| Consecutive Numbers | 180 |
| Employees Earning More Than Their Managers | 181 |
| Duplicate Emails | 182 |
| Customers Who Never Order | 183 |
| Department Highest Salary | 184 |
| Department Top Three Salaries | 185 |
| Delete Duplicate Emails | 196 |
| Rising Temperature | 197 |
| Game Play Analysis I | 511 |
| Classes With at Least 5 Students | 596 |
| Exchange Seats | 626 |
| Customer Who Visited but Did Not Make Any Transactions | 1581 |
| Average Time of Process per Machine | 1661 |
| Employee Bonus | 577 |
| Product Sales Analysis I | 1068 |
| Big Countries | 595 |
