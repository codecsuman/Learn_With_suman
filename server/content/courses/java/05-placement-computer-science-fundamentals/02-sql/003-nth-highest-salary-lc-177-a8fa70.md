---
{
  "schemaVersion": 1,
  "id": "java-placement-computer-science-fundamentals-sql-nth-highest-salary-lc-177-a8fa70c53f",
  "slug": "nth-highest-salary-lc-177",
  "title": "Nth Highest Salary — LC 177",
  "order": 3,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "SQL placement practice",
  "leetcode": 177,
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---


<!-- owner-authorized-completion:2026-12-18 -->

## Problem and schema

Return the Nth highest distinct salary through the required MySQL function.

Dialect: **MySQL 8+**. The table names match the exercise; fixtures below are original teaching data. Run them in a disposable schema, not the LMS database.

```sql
CREATE TABLE Employee(id INT PRIMARY KEY, salary INT);
INSERT INTO Employee VALUES (1,100),(2,300),(3,300),(4,200);
```

## Complete answer

```sql
CREATE FUNCTION getNthHighestSalary(N INT) RETURNS INT
READS SQL DATA
BEGIN
    IF N <= 0 THEN RETURN NULL; END IF;
    RETURN (
        SELECT MAX(salary)
        FROM (
            SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS salary_rank
            FROM Employee
            WHERE salary IS NOT NULL
        ) ranked
        WHERE salary_rank = N
    );
END
```

## Code explanation and dry run

DENSE_RANK assigns 300 -> 1, 200 -> 2 and 100 -> 3, without gaps for ties. MAX collapses equal ranked salaries into one scalar and returns NULL if the rank is absent. The fixture tests N=2. In a MySQL CLI, change the statement delimiter while creating the routine; a judge submits the function as one statement.

Expected rows for the fixture (row order is unspecified unless ORDER BY is present; `None` below represents SQL NULL):

```text
(200,)
```

## Edge cases and complexity

Test N=1, N larger than the distinct count and nonpositive N. SQLite cannot create MySQL stored functions; the ranked SELECT is fixture-tested separately, while the MySQL routine wrapper needs MySQL/judge execution.

There is no universal runtime for a SQL statement: inspect EXPLAIN with actual row counts and indexes. A scan/group typically processes all relevant rows; sort-based grouping/window ranking can cost O(n log n) time and O(n) working space. Appropriate join-key indexes avoid repeated full scans. A nested-loop join without useful indexes can cost O(n*m). Confirm cardinality and ties before optimizing.

## Independent practice

Rebuild the query from the schema, predict the fixture result, then add a tie, missing relation or boundary case from the notes. Explain why each join, aggregate or window clause is necessary.

Reference for ranking semantics: [MySQL window functions](https://dev.mysql.com/doc/refman/8.4/en/window-function-descriptions.html). [Exercise 177](https://leetcode.com/problems/nth-highest-salary/). The answer and fixture are newly authored, not extracted from an editorial.
