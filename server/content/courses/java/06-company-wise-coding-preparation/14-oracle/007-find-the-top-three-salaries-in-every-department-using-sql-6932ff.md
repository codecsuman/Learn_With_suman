---
{
  "schemaVersion": 1,
  "id": "java-company-wise-coding-preparation-oracle-find-the-top-three-salaries-in-every-departme-6932ff2726",
  "slug": "find-the-top-three-salaries-in-every-department-using-sql",
  "title": "Find the top three salaries in every department using SQL.",
  "order": 7,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "Representative practice",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---


<!-- owner-authorized-completion:2026-12-18 -->

## Problem and schema

Return employees whose salaries are among the top three distinct salaries in their department.

Dialect: **MySQL 8+**. The table names match the exercise; fixtures below are original teaching data. Run them in a disposable schema, not the LMS database.

```sql
CREATE TABLE Department(id INT PRIMARY KEY, name VARCHAR(50));
CREATE TABLE Employee(id INT PRIMARY KEY, name VARCHAR(50), salary INT, departmentId INT);
INSERT INTO Department VALUES (1,'IT');
INSERT INTO Employee VALUES (1,'Asha',90,1),(2,'Ravi',90,1),(3,'Mina',80,1),(4,'Dev',70,1),(5,'Ira',60,1);
```

## Complete answer

```sql
WITH ranked AS (
    SELECT e.*, DENSE_RANK() OVER (PARTITION BY departmentId ORDER BY salary DESC) AS salary_rank
    FROM Employee e
)
SELECT d.name AS Department, r.name AS Employee, r.salary AS Salary
FROM ranked r JOIN Department d ON d.id = r.departmentId
WHERE r.salary_rank <= 3;
```

## Code explanation and dry run

PARTITION BY restarts ranking for every department. DENSE_RANK preserves all employees tied at ranks 1, 2 or 3. The derived ranking must be filtered at the outer level after window evaluation.

Expected rows for the fixture (row order is unspecified unless ORDER BY is present; `None` below represents SQL NULL):

```text
('IT', 'Asha', 90)
('IT', 'Ravi', 90)
('IT', 'Mina', 80)
('IT', 'Dev', 70)
```

## Edge cases and complexity

Top three salary levels can contain more than three employees. Test departments with fewer than three salary levels.

There is no universal runtime for a SQL statement: inspect EXPLAIN with actual row counts and indexes. A scan/group typically processes all relevant rows; sort-based grouping/window ranking can cost O(n log n) time and O(n) working space. Appropriate join-key indexes avoid repeated full scans. A nested-loop join without useful indexes can cost O(n*m). Confirm cardinality and ties before optimizing.

## Independent practice

Rebuild the query from the schema, predict the fixture result, then add a tie, missing relation or boundary case from the notes. Explain why each join, aggregate or window clause is necessary.

Reference for ranking semantics: [MySQL window functions](https://dev.mysql.com/doc/refman/8.4/en/window-function-descriptions.html). [Exercise 185](https://leetcode.com/problems/department-top-three-salaries/). The answer and fixture are newly authored, not extracted from an editorial.
