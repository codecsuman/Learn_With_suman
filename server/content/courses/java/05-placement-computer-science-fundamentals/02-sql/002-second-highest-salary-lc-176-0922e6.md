---
{
  "schemaVersion": 1,
  "id": "java-placement-computer-science-fundamentals-sql-second-highest-salary-lc-176-0922e6bb70",
  "slug": "second-highest-salary-lc-176",
  "title": "Second Highest Salary — LC 176",
  "order": 2,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "SQL placement practice",
  "leetcode": 176,
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---


<!-- owner-authorized-completion:2026-12-18 -->

## Problem and schema

Return the second highest distinct salary, or one NULL value when it does not exist.

Dialect: **MySQL 8+**. The table names match the exercise; fixtures below are original teaching data. Run them in a disposable schema, not the LMS database.

```sql
CREATE TABLE Employee(id INT PRIMARY KEY, salary INT);
INSERT INTO Employee VALUES (1,100),(2,300),(3,300),(4,200);
```

## Complete answer

```sql
SELECT MAX(salary) AS SecondHighestSalary
FROM Employee
WHERE salary < (SELECT MAX(salary) FROM Employee);
```

## Code explanation and dry run

The subquery finds 300. Filtering salaries strictly below 300 leaves 100 and 200; the outer MAX returns 200. An aggregate over an empty set returns NULL, so the result still has one row.

Expected rows for the fixture (row order is unspecified unless ORDER BY is present; `None` below represents SQL NULL):

```text
(200,)
```

## Edge cases and complexity

Test an empty table, one distinct salary, tied maximum salaries and negative salaries. Ranking must use distinct salary values, not employee positions.

There is no universal runtime for a SQL statement: inspect EXPLAIN with actual row counts and indexes. A scan/group typically processes all relevant rows; sort-based grouping/window ranking can cost O(n log n) time and O(n) working space. Appropriate join-key indexes avoid repeated full scans. A nested-loop join without useful indexes can cost O(n*m). Confirm cardinality and ties before optimizing.

## Independent practice

Rebuild the query from the schema, predict the fixture result, then add a tie, missing relation or boundary case from the notes. Explain why each join, aggregate or window clause is necessary.

Reference for ranking semantics: [MySQL window functions](https://dev.mysql.com/doc/refman/8.4/en/window-function-descriptions.html). [Exercise 176](https://leetcode.com/problems/second-highest-salary/). The answer and fixture are newly authored, not extracted from an editorial.
