---
{
  "schemaVersion": 1,
  "id": "java-placement-computer-science-fundamentals-sql-duplicate-emails-lc-182-e0f585a95f",
  "slug": "duplicate-emails-lc-182",
  "title": "Duplicate Emails — LC 182",
  "order": 7,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "SQL placement practice",
  "leetcode": 182,
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---


<!-- owner-authorized-completion:2026-12-18 -->

## Problem and schema

Return each email appearing more than once.

Dialect: **MySQL 8+**. The table names match the exercise; fixtures below are original teaching data. Run them in a disposable schema, not the LMS database.

```sql
CREATE TABLE Person(id INT PRIMARY KEY, email VARCHAR(100));
INSERT INTO Person VALUES (1,'a@test'),(2,'b@test'),(3,'a@test');
```

## Complete answer

```sql
SELECT email AS Email FROM Person GROUP BY email HAVING COUNT(*) > 1;
```

## Code explanation and dry run

GROUP BY forms one group per email. HAVING filters after aggregation; WHERE cannot filter COUNT(*) at this query level.

Expected rows for the fixture (row order is unspecified unless ORDER BY is present; `None` below represents SQL NULL):

```text
('a@test',)
```

## Edge cases and complexity

Test three duplicates and no duplicates. Case sensitivity follows database collation; document a normalization policy if adapting the exercise.

There is no universal runtime for a SQL statement: inspect EXPLAIN with actual row counts and indexes. A scan/group typically processes all relevant rows; sort-based grouping/window ranking can cost O(n log n) time and O(n) working space. Appropriate join-key indexes avoid repeated full scans. A nested-loop join without useful indexes can cost O(n*m). Confirm cardinality and ties before optimizing.

## Independent practice

Rebuild the query from the schema, predict the fixture result, then add a tie, missing relation or boundary case from the notes. Explain why each join, aggregate or window clause is necessary.

Reference for ranking semantics: [MySQL window functions](https://dev.mysql.com/doc/refman/8.4/en/window-function-descriptions.html). [Exercise 182](https://leetcode.com/problems/duplicate-emails/). The answer and fixture are newly authored, not extracted from an editorial.
