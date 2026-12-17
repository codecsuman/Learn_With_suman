---
{
  "schemaVersion": 1,
  "id": "java-placement-computer-science-fundamentals-sql-rising-temperature-lc-197-c38114a028",
  "slug": "rising-temperature-lc-197",
  "title": "Rising Temperature — LC 197",
  "order": 12,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "SQL placement practice",
  "leetcode": 197,
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---


<!-- owner-authorized-completion:2026-12-18 -->

## Problem and schema

Return days warmer than the immediately previous calendar date.

Dialect: **MySQL 8+**. The table names match the exercise; fixtures below are original teaching data. Run them in a disposable schema, not the LMS database.

```sql
CREATE TABLE Weather(id INT PRIMARY KEY, recordDate DATE, temperature INT);
INSERT INTO Weather VALUES (1,'2024-01-01',10),(2,'2024-01-02',15),(3,'2024-01-04',20);
```

## Complete answer

```sql
SELECT today.id FROM Weather today JOIN Weather yesterday
ON today.recordDate = DATE_ADD(yesterday.recordDate, INTERVAL 1 DAY)
WHERE today.temperature > yesterday.temperature;
```

## Code explanation and dry run

Join by an exact one-day date offset. January 4 must not compare with January 2 merely because it is the preceding stored row.

Expected rows for the fixture (row order is unspecified unless ORDER BY is present; `None` below represents SQL NULL):

```text
(2,)
```

## Edge cases and complexity

Test date gaps, equal temperatures and month/year boundaries. MySQL DATE_ADD syntax is replaced with SQLite date() only for local fixture verification.

There is no universal runtime for a SQL statement: inspect EXPLAIN with actual row counts and indexes. A scan/group typically processes all relevant rows; sort-based grouping/window ranking can cost O(n log n) time and O(n) working space. Appropriate join-key indexes avoid repeated full scans. A nested-loop join without useful indexes can cost O(n*m). Confirm cardinality and ties before optimizing.

## Independent practice

Rebuild the query from the schema, predict the fixture result, then add a tie, missing relation or boundary case from the notes. Explain why each join, aggregate or window clause is necessary.

Reference for ranking semantics: [MySQL window functions](https://dev.mysql.com/doc/refman/8.4/en/window-function-descriptions.html). [Exercise 197](https://leetcode.com/problems/rising-temperature/). The answer and fixture are newly authored, not extracted from an editorial.
