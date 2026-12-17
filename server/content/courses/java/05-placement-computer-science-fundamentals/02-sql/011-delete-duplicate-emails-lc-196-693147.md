---
{
  "schemaVersion": 1,
  "id": "java-placement-computer-science-fundamentals-sql-delete-duplicate-emails-lc-196-6931471850",
  "slug": "delete-duplicate-emails-lc-196",
  "title": "Delete Duplicate Emails — LC 196",
  "order": 11,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "SQL placement practice",
  "leetcode": 196,
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---


<!-- owner-authorized-completion:2026-12-18 -->

## Problem and schema

Delete duplicate email rows, keeping the row with the smallest id for each email.

Dialect: **MySQL 8+**. The table names match the exercise; fixtures below are original teaching data. Run them in a disposable schema, not the LMS database.

```sql
CREATE TABLE Person(id INT PRIMARY KEY, email VARCHAR(100));
INSERT INTO Person VALUES (1,'a@test'),(2,'a@test'),(3,'b@test');
```

## Complete answer

```sql
DELETE newer FROM Person newer
JOIN Person older ON newer.email = older.email AND newer.id > older.id;
```

## Code explanation and dry run

Every duplicate except the minimum-id row has an older matching row and is deleted. This is an actual DELETE, not a SELECT of deduplicated results. Preview the matching rows before adapting it to personal data.

Expected rows for the fixture (row order is unspecified unless ORDER BY is present; `None` below represents SQL NULL):

```text
(1, 'a@test')
(3, 'b@test')
```

## Edge cases and complexity

The exercise assumes non-null emails. If NULL emails are considered equal in a variant, use MySQL null-safe equality <=>. Run this fixture only in a disposable database.

There is no universal runtime for a SQL statement: inspect EXPLAIN with actual row counts and indexes. A scan/group typically processes all relevant rows; sort-based grouping/window ranking can cost O(n log n) time and O(n) working space. Appropriate join-key indexes avoid repeated full scans. A nested-loop join without useful indexes can cost O(n*m). Confirm cardinality and ties before optimizing.

## Independent practice

Rebuild the query from the schema, predict the fixture result, then add a tie, missing relation or boundary case from the notes. Explain why each join, aggregate or window clause is necessary.

Reference for ranking semantics: [MySQL window functions](https://dev.mysql.com/doc/refman/8.4/en/window-function-descriptions.html). [Exercise 196](https://leetcode.com/problems/delete-duplicate-emails/). The answer and fixture are newly authored, not extracted from an editorial.
