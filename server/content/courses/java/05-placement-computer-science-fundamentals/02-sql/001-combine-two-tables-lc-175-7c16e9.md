---
{
  "schemaVersion": 1,
  "id": "java-placement-computer-science-fundamentals-sql-combine-two-tables-lc-175-7c16e981e1",
  "slug": "combine-two-tables-lc-175",
  "title": "Combine Two Tables — LC 175",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "SQL placement practice",
  "leetcode": 175,
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---


<!-- owner-authorized-completion:2026-12-18 -->

## Problem and schema

Return every person with their address, including people without an address.

Dialect: **MySQL 8+**. The table names match the exercise; fixtures below are original teaching data. Run them in a disposable schema, not the LMS database.

```sql
CREATE TABLE Person(personId INT PRIMARY KEY, lastName VARCHAR(50), firstName VARCHAR(50));
CREATE TABLE Address(addressId INT PRIMARY KEY, personId INT, city VARCHAR(50), state VARCHAR(50));
INSERT INTO Person VALUES (1,'Sen','Asha'),(2,'Das','Ravi');
INSERT INTO Address VALUES (10,1,'Pune','MH');
```

## Complete answer

```sql
SELECT p.firstName, p.lastName, a.city, a.state
FROM Person p LEFT JOIN Address a ON a.personId = p.personId;
```

## Code explanation and dry run

Person is the preserved side of LEFT JOIN. Matching addresses supply city/state; an unmatched person produces NULL address columns. An inner join would silently remove Ravi.

Expected rows for the fixture (row order is unspecified unless ORDER BY is present; `None` below represents SQL NULL):

```text
('Asha', 'Sen', 'Pune', 'MH')
('Ravi', 'Das', None, None)
```

## Edge cases and complexity

Multiple addresses produce multiple rows for the same person; do not invent a one-address rule. A filter on the right table in WHERE can unintentionally turn this into an inner join.

There is no universal runtime for a SQL statement: inspect EXPLAIN with actual row counts and indexes. A scan/group typically processes all relevant rows; sort-based grouping/window ranking can cost O(n log n) time and O(n) working space. Appropriate join-key indexes avoid repeated full scans. A nested-loop join without useful indexes can cost O(n*m). Confirm cardinality and ties before optimizing.

## Independent practice

Rebuild the query from the schema, predict the fixture result, then add a tie, missing relation or boundary case from the notes. Explain why each join, aggregate or window clause is necessary.

Reference for ranking semantics: [MySQL window functions](https://dev.mysql.com/doc/refman/8.4/en/window-function-descriptions.html). [Exercise 175](https://leetcode.com/problems/combine-two-tables/). The answer and fixture are newly authored, not extracted from an editorial.
