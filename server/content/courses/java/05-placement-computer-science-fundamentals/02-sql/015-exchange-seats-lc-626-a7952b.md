---
{
  "schemaVersion": 1,
  "id": "java-placement-computer-science-fundamentals-sql-exchange-seats-lc-626-a7952b1721",
  "slug": "exchange-seats-lc-626",
  "title": "Exchange Seats — LC 626",
  "order": 15,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "SQL placement practice",
  "leetcode": 626,
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---


<!-- owner-authorized-completion:2026-12-18 -->

## Problem and schema

Swap every adjacent pair of seat IDs; leave the final odd seat unchanged.

Dialect: **MySQL 8+**. The table names match the exercise; fixtures below are original teaching data. Run them in a disposable schema, not the LMS database.

```sql
CREATE TABLE Seat(id INT PRIMARY KEY, student VARCHAR(50));
INSERT INTO Seat VALUES (1,'A'),(2,'B'),(3,'C');
```

## Complete answer

```sql
SELECT CASE
    WHEN id % 2 = 0 THEN id - 1
    WHEN id < (SELECT MAX(id) FROM Seat) THEN id + 1
    ELSE id END AS id, student
FROM Seat ORDER BY id;
```

## Code explanation and dry run

Even IDs move one left. Odd IDs with a partner move one right. The last odd ID has no partner and stays in place. ORDER BY uses the computed output id.

Expected rows for the fixture (row order is unspecified unless ORDER BY is present; `None` below represents SQL NULL):

```text
(1, 'B')
(2, 'A')
(3, 'C')
```

## Edge cases and complexity

This relies on consecutive IDs starting at 1, as in the exercise. Test one seat and an even seat count.

There is no universal runtime for a SQL statement: inspect EXPLAIN with actual row counts and indexes. A scan/group typically processes all relevant rows; sort-based grouping/window ranking can cost O(n log n) time and O(n) working space. Appropriate join-key indexes avoid repeated full scans. A nested-loop join without useful indexes can cost O(n*m). Confirm cardinality and ties before optimizing.

## Independent practice

Rebuild the query from the schema, predict the fixture result, then add a tie, missing relation or boundary case from the notes. Explain why each join, aggregate or window clause is necessary.

Reference for ranking semantics: [MySQL window functions](https://dev.mysql.com/doc/refman/8.4/en/window-function-descriptions.html). [Exercise 626](https://leetcode.com/problems/exchange-seats/). The answer and fixture are newly authored, not extracted from an editorial.
