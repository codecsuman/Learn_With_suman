---
{
  "schemaVersion": 1,
  "id": "java-placement-computer-science-fundamentals-sql-big-countries-lc-595-a8b007b87d",
  "slug": "big-countries-lc-595",
  "title": "Big Countries — LC 595",
  "order": 20,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "SQL placement practice",
  "leetcode": 595,
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---


<!-- owner-authorized-completion:2026-12-18 -->

## Problem and schema

Return countries with area at least 3,000,000 or population at least 25,000,000.

Dialect: **MySQL 8+**. The table names match the exercise; fixtures below are original teaching data. Run them in a disposable schema, not the LMS database.

```sql
CREATE TABLE World(name VARCHAR(50) PRIMARY KEY, continent VARCHAR(50), area INT, population BIGINT, gdp BIGINT);
INSERT INTO World VALUES ('AreaLand','X',3000000,100,0),('PeopleLand','Y',10,25000000,0),('Small','X',10,100,0);
```

## Complete answer

```sql
SELECT name, population, area FROM World
WHERE area >= 3000000 OR population >= 25000000;
```

## Code explanation and dry run

OR accepts either threshold. AND would wrongly require both. Using >= includes countries exactly on either boundary.

Expected rows for the fixture (row order is unspecified unless ORDER BY is present; `None` below represents SQL NULL):

```text
('AreaLand', 100, 3000000)
('PeopleLand', 25000000, 10)
```

## Edge cases and complexity

Test countries meeting one, both or neither threshold. A country satisfying both still appears once.

There is no universal runtime for a SQL statement: inspect EXPLAIN with actual row counts and indexes. A scan/group typically processes all relevant rows; sort-based grouping/window ranking can cost O(n log n) time and O(n) working space. Appropriate join-key indexes avoid repeated full scans. A nested-loop join without useful indexes can cost O(n*m). Confirm cardinality and ties before optimizing.

## Independent practice

Rebuild the query from the schema, predict the fixture result, then add a tie, missing relation or boundary case from the notes. Explain why each join, aggregate or window clause is necessary.

Reference for ranking semantics: [MySQL window functions](https://dev.mysql.com/doc/refman/8.4/en/window-function-descriptions.html). [Exercise 595](https://leetcode.com/problems/big-countries/). The answer and fixture are newly authored, not extracted from an editorial.
