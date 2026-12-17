---
{
  "schemaVersion": 1,
  "id": "java-placement-computer-science-fundamentals-sql-consecutive-numbers-lc-180-291ddf7c79",
  "slug": "consecutive-numbers-lc-180",
  "title": "Consecutive Numbers — LC 180",
  "order": 5,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "SQL placement practice",
  "leetcode": 180,
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---


<!-- owner-authorized-completion:2026-12-18 -->

## Problem and schema

Find values occurring in at least three consecutive rows when ordered by id.

Dialect: **MySQL 8+**. The table names match the exercise; fixtures below are original teaching data. Run them in a disposable schema, not the LMS database.

```sql
CREATE TABLE Logs(id INT PRIMARY KEY, num INT);
INSERT INTO Logs VALUES (1,4),(2,4),(3,4),(4,2),(5,4);
```

## Complete answer

```sql
WITH runs AS (
    SELECT num, LAG(num,1) OVER (ORDER BY id) AS previous,
           LAG(num,2) OVER (ORDER BY id) AS previous_two
    FROM Logs
)
SELECT DISTINCT num AS ConsecutiveNums FROM runs
WHERE num = previous AND num = previous_two;
```

## Code explanation and dry run

LAG reads the preceding ordered rows. The third 4 matches both predecessors, so 4 qualifies. DISTINCT prevents repeated output for longer runs. The condition concerns consecutive records in id order, not arbitrary table storage order.

Expected rows for the fixture (row order is unspecified unless ORDER BY is present; `None` below represents SQL NULL):

```text
(4,)
```

## Edge cases and complexity

Test fewer than three rows, runs of four or more, and separated runs. If a variant explicitly requires consecutive numeric IDs, also compare id gaps.

There is no universal runtime for a SQL statement: inspect EXPLAIN with actual row counts and indexes. A scan/group typically processes all relevant rows; sort-based grouping/window ranking can cost O(n log n) time and O(n) working space. Appropriate join-key indexes avoid repeated full scans. A nested-loop join without useful indexes can cost O(n*m). Confirm cardinality and ties before optimizing.

## Independent practice

Rebuild the query from the schema, predict the fixture result, then add a tie, missing relation or boundary case from the notes. Explain why each join, aggregate or window clause is necessary.

Reference for ranking semantics: [MySQL window functions](https://dev.mysql.com/doc/refman/8.4/en/window-function-descriptions.html). [Exercise 180](https://leetcode.com/problems/consecutive-numbers/). The answer and fixture are newly authored, not extracted from an editorial.
