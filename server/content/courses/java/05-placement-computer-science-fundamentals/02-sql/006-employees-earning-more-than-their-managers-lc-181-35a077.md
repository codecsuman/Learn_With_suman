---
{
  "schemaVersion": 1,
  "id": "java-placement-computer-science-fundamentals-sql-employees-earning-more-than-their-managers-lc-35a0777c22",
  "slug": "employees-earning-more-than-their-managers-lc-181",
  "title": "Employees Earning More Than Their Managers — LC 181",
  "order": 6,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "SQL placement practice",
  "leetcode": 181,
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---


<!-- owner-authorized-completion:2026-12-18 -->

## Problem and schema

Find employees paid more than their own manager.

Dialect: **MySQL 8+**. The table names match the exercise; fixtures below are original teaching data. Run them in a disposable schema, not the LMS database.

```sql
CREATE TABLE Employee(id INT PRIMARY KEY, name VARCHAR(50), salary INT, managerId INT);
INSERT INTO Employee VALUES (1,'Asha',90,2),(2,'Ravi',80,NULL),(3,'Mina',70,2);
```

## Complete answer

```sql
SELECT e.name AS Employee FROM Employee e
JOIN Employee m ON m.id = e.managerId
WHERE e.salary > m.salary;
```

## Code explanation and dry run

Alias e represents a report and m represents a manager from the same table. Joining managerId to id establishes the relationship; comparing unrelated employees would answer a different question.

Expected rows for the fixture (row order is unspecified unless ORDER BY is present; `None` below represents SQL NULL):

```text
('Asha',)
```

## Edge cases and complexity

Equal salaries do not qualify. A NULL managerId has no matching manager and is excluded.

There is no universal runtime for a SQL statement: inspect EXPLAIN with actual row counts and indexes. A scan/group typically processes all relevant rows; sort-based grouping/window ranking can cost O(n log n) time and O(n) working space. Appropriate join-key indexes avoid repeated full scans. A nested-loop join without useful indexes can cost O(n*m). Confirm cardinality and ties before optimizing.

## Independent practice

Rebuild the query from the schema, predict the fixture result, then add a tie, missing relation or boundary case from the notes. Explain why each join, aggregate or window clause is necessary.

Reference for ranking semantics: [MySQL window functions](https://dev.mysql.com/doc/refman/8.4/en/window-function-descriptions.html). [Exercise 181](https://leetcode.com/problems/employees-earning-more-than-their-managers/). The answer and fixture are newly authored, not extracted from an editorial.
