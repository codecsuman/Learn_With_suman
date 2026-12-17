---
{
  "schemaVersion": 1,
  "id": "java-placement-computer-science-fundamentals-sql-game-play-analysis-i-lc-511-2436b523e7",
  "slug": "game-play-analysis-i-lc-511",
  "title": "Game Play Analysis I — LC 511",
  "order": 13,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "SQL placement practice",
  "leetcode": 511,
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---


<!-- owner-authorized-completion:2026-12-18 -->

## Problem and schema

Find the first login date for each player.

Dialect: **MySQL 8+**. The table names match the exercise; fixtures below are original teaching data. Run them in a disposable schema, not the LMS database.

```sql
CREATE TABLE Activity(player_id INT, device_id INT, event_date DATE, games_played INT, PRIMARY KEY(player_id,event_date));
INSERT INTO Activity VALUES (1,3,'2024-03-02',0),(1,3,'2024-03-01',5),(2,7,'2024-04-01',1);
```

## Complete answer

```sql
SELECT player_id, MIN(event_date) AS first_login FROM Activity GROUP BY player_id;
```

## Code explanation and dry run

MIN chooses the earliest date within each player group. games_played=0 still represents a login and must not be filtered out.

Expected rows for the fixture (row order is unspecified unless ORDER BY is present; `None` below represents SQL NULL):

```text
(1, '2024-03-01')
(2, '2024-04-01')
```

## Edge cases and complexity

Test one login and multiple devices for a player. Dates should use an actual date type in MySQL.

There is no universal runtime for a SQL statement: inspect EXPLAIN with actual row counts and indexes. A scan/group typically processes all relevant rows; sort-based grouping/window ranking can cost O(n log n) time and O(n) working space. Appropriate join-key indexes avoid repeated full scans. A nested-loop join without useful indexes can cost O(n*m). Confirm cardinality and ties before optimizing.

## Independent practice

Rebuild the query from the schema, predict the fixture result, then add a tie, missing relation or boundary case from the notes. Explain why each join, aggregate or window clause is necessary.

Reference for ranking semantics: [MySQL window functions](https://dev.mysql.com/doc/refman/8.4/en/window-function-descriptions.html). [Exercise 511](https://leetcode.com/problems/game-play-analysis-i/). The answer and fixture are newly authored, not extracted from an editorial.
