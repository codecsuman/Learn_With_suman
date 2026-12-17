---
{
  "schemaVersion": 1,
  "id": "java-placement-computer-science-fundamentals-sql-classes-with-at-least-5-students-lc-596-0218929bdd",
  "slug": "classes-with-at-least-5-students-lc-596",
  "title": "Classes With at Least 5 Students — LC 596",
  "order": 14,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "SQL placement practice",
  "leetcode": 596,
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---


<!-- owner-authorized-completion:2026-12-18 -->

## Problem and schema

Return classes with at least five enrolled students.

Dialect: **MySQL 8+**. The table names match the exercise; fixtures below are original teaching data. Run them in a disposable schema, not the LMS database.

```sql
CREATE TABLE Courses(student VARCHAR(50), class VARCHAR(50), PRIMARY KEY(student,class));
INSERT INTO Courses VALUES ('A','Math'),('B','Math'),('C','Math'),('D','Math'),('E','Math'),('A','Art');
```

## Complete answer

```sql
SELECT class FROM Courses GROUP BY class HAVING COUNT(*) >= 5;
```

## Code explanation and dry run

The composite key prevents duplicate student/class enrolments, so COUNT(*) counts students correctly. HAVING retains the group of exactly five as well as larger groups.

Expected rows for the fixture (row order is unspecified unless ORDER BY is present; `None` below represents SQL NULL):

```text
('Math',)
```

## Edge cases and complexity

If the adapted schema permits duplicate enrolments, use COUNT(DISTINCT student) instead. Test exactly four and five students.

There is no universal runtime for a SQL statement: inspect EXPLAIN with actual row counts and indexes. A scan/group typically processes all relevant rows; sort-based grouping/window ranking can cost O(n log n) time and O(n) working space. Appropriate join-key indexes avoid repeated full scans. A nested-loop join without useful indexes can cost O(n*m). Confirm cardinality and ties before optimizing.

## Independent practice

Rebuild the query from the schema, predict the fixture result, then add a tie, missing relation or boundary case from the notes. Explain why each join, aggregate or window clause is necessary.

Reference for ranking semantics: [MySQL window functions](https://dev.mysql.com/doc/refman/8.4/en/window-function-descriptions.html). [Exercise 596](https://leetcode.com/problems/classes-with-at-least-5-students/). The answer and fixture are newly authored, not extracted from an editorial.
