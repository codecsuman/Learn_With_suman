---
{
  "schemaVersion": 1,
  "id": "java-placement-computer-science-fundamentals-sql-employee-bonus-lc-577-320875138d",
  "slug": "employee-bonus-lc-577",
  "title": "Employee Bonus — LC 577",
  "order": 18,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "SQL placement practice",
  "leetcode": 577,
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---


<!-- owner-authorized-completion:2026-12-18 -->

## Problem and schema

Return employees with bonus below 1000, including employees with no bonus record.

Dialect: **MySQL 8+**. The table names match the exercise; fixtures below are original teaching data. Run them in a disposable schema, not the LMS database.

```sql
CREATE TABLE Employee(empId INT PRIMARY KEY, name VARCHAR(50), supervisor INT, salary INT);
CREATE TABLE Bonus(empId INT PRIMARY KEY, bonus INT);
INSERT INTO Employee VALUES (1,'Asha',NULL,5000),(2,'Ravi',1,4000),(3,'Mina',1,4000);
INSERT INTO Bonus VALUES (1,1500),(2,500);
```

## Complete answer

```sql
SELECT e.name, b.bonus FROM Employee e LEFT JOIN Bonus b ON b.empId = e.empId
WHERE b.bonus < 1000 OR b.bonus IS NULL;
```

## Code explanation and dry run

The outer join preserves missing bonus rows. SQL comparisons with NULL yield UNKNOWN, so bonus < 1000 alone would incorrectly discard Mina.

Expected rows for the fixture (row order is unspecified unless ORDER BY is present; `None` below represents SQL NULL):

```text
('Ravi', 500)
('Mina', None)
```

## Edge cases and complexity

A bonus of exactly 1000 is excluded. Test an empty Bonus table and a zero bonus.

There is no universal runtime for a SQL statement: inspect EXPLAIN with actual row counts and indexes. A scan/group typically processes all relevant rows; sort-based grouping/window ranking can cost O(n log n) time and O(n) working space. Appropriate join-key indexes avoid repeated full scans. A nested-loop join without useful indexes can cost O(n*m). Confirm cardinality and ties before optimizing.

## Independent practice

Rebuild the query from the schema, predict the fixture result, then add a tie, missing relation or boundary case from the notes. Explain why each join, aggregate or window clause is necessary.

Reference for ranking semantics: [MySQL window functions](https://dev.mysql.com/doc/refman/8.4/en/window-function-descriptions.html). [Exercise 577](https://leetcode.com/problems/employee-bonus/). The answer and fixture are newly authored, not extracted from an editorial.
