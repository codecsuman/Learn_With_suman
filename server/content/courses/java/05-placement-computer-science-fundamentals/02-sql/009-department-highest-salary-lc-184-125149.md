---
{
  "schemaVersion": 1,
  "id": "java-placement-computer-science-fundamentals-sql-department-highest-salary-lc-184-125149145f",
  "slug": "department-highest-salary-lc-184",
  "title": "Department Highest Salary — LC 184",
  "order": 9,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "SQL placement practice",
  "leetcode": 184,
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---


<!-- owner-authorized-completion:2026-12-18 -->

## Problem and schema

Return every employee tied for the maximum salary in their department.

Dialect: **MySQL 8+**. The table names match the exercise; fixtures below are original teaching data. Run them in a disposable schema, not the LMS database.

```sql
CREATE TABLE Department(id INT PRIMARY KEY, name VARCHAR(50));
CREATE TABLE Employee(id INT PRIMARY KEY, name VARCHAR(50), salary INT, departmentId INT);
INSERT INTO Department VALUES (1,'IT'),(2,'Sales');
INSERT INTO Employee VALUES (1,'Asha',90,1),(2,'Ravi',90,1),(3,'Mina',80,1),(4,'Dev',70,2);
```

## Complete answer

```sql
SELECT d.name AS Department, e.name AS Employee, e.salary AS Salary
FROM Employee e JOIN Department d ON d.id = e.departmentId
JOIN (SELECT departmentId, MAX(salary) AS top_salary FROM Employee GROUP BY departmentId) maxima
  ON maxima.departmentId = e.departmentId AND maxima.top_salary = e.salary;
```

## Code explanation and dry run

The grouped subquery computes one maximum per department; joining on both department and salary retains all ties. LIMIT 1 would incorrectly discard tied employees.

Expected rows for the fixture (row order is unspecified unless ORDER BY is present; `None` below represents SQL NULL):

```text
('IT', 'Asha', 90)
('IT', 'Ravi', 90)
('Sales', 'Dev', 70)
```

## Edge cases and complexity

Departments with no employees produce no result. Test identical salaries in different departments.

There is no universal runtime for a SQL statement: inspect EXPLAIN with actual row counts and indexes. A scan/group typically processes all relevant rows; sort-based grouping/window ranking can cost O(n log n) time and O(n) working space. Appropriate join-key indexes avoid repeated full scans. A nested-loop join without useful indexes can cost O(n*m). Confirm cardinality and ties before optimizing.

## Independent practice

Rebuild the query from the schema, predict the fixture result, then add a tie, missing relation or boundary case from the notes. Explain why each join, aggregate or window clause is necessary.

Reference for ranking semantics: [MySQL window functions](https://dev.mysql.com/doc/refman/8.4/en/window-function-descriptions.html). [Exercise 184](https://leetcode.com/problems/department-highest-salary/). The answer and fixture are newly authored, not extracted from an editorial.
