---
{
  "schemaVersion": 1,
  "id": "java-placement-computer-science-fundamentals-sql-average-time-of-process-per-machine-lc-1661-bd781cd1c4",
  "slug": "average-time-of-process-per-machine-lc-1661",
  "title": "Average Time of Process per Machine — LC 1661",
  "order": 17,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "SQL placement practice",
  "leetcode": 1661,
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---


<!-- owner-authorized-completion:2026-12-18 -->

## Problem and schema

Average each machine’s process duration, rounded to three decimal places.

Dialect: **MySQL 8+**. The table names match the exercise; fixtures below are original teaching data. Run them in a disposable schema, not the LMS database.

```sql
CREATE TABLE Activity(machine_id INT, process_id INT, activity_type VARCHAR(5), timestamp DECIMAL(10,3), PRIMARY KEY(machine_id,process_id,activity_type));
INSERT INTO Activity VALUES (1,0,'start',1.0),(1,0,'end',3.0),(1,1,'start',4.0),(1,1,'end',7.0);
```

## Complete answer

```sql
SELECT s.machine_id, ROUND(AVG(e.timestamp - s.timestamp),3) AS processing_time
FROM Activity s JOIN Activity e
ON e.machine_id = s.machine_id AND e.process_id = s.process_id
AND s.activity_type = 'start' AND e.activity_type = 'end'
GROUP BY s.machine_id;
```

## Code explanation and dry run

Pair starts and ends on BOTH machine_id and process_id, subtract timestamps and average the resulting durations. Here durations 2 and 3 average to 2.500; a database client may display the numeric value as 2.5.

Expected rows for the fixture (row order is unspecified unless ORDER BY is present; `None` below represents SQL NULL):

```text
(1, 2.5)
```

## Edge cases and complexity

The problem guarantees a start/end pair for each process. Missing or duplicate events in real telemetry require an explicit data-quality policy.

There is no universal runtime for a SQL statement: inspect EXPLAIN with actual row counts and indexes. A scan/group typically processes all relevant rows; sort-based grouping/window ranking can cost O(n log n) time and O(n) working space. Appropriate join-key indexes avoid repeated full scans. A nested-loop join without useful indexes can cost O(n*m). Confirm cardinality and ties before optimizing.

## Independent practice

Rebuild the query from the schema, predict the fixture result, then add a tie, missing relation or boundary case from the notes. Explain why each join, aggregate or window clause is necessary.

Reference for ranking semantics: [MySQL window functions](https://dev.mysql.com/doc/refman/8.4/en/window-function-descriptions.html). [Exercise 1661](https://leetcode.com/problems/average-time-of-process-per-machine/). The answer and fixture are newly authored, not extracted from an editorial.
