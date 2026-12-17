---
{
  "schemaVersion": 1,
  "id": "java-placement-computer-science-fundamentals-sql-customer-who-visited-but-did-not-make-any-tra-c21b6cfc10",
  "slug": "customer-who-visited-but-did-not-make-any-transactions-lc-1581",
  "title": "Customer Who Visited but Did Not Make Any Transactions — LC 1581",
  "order": 16,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "SQL placement practice",
  "leetcode": 1581,
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---


<!-- owner-authorized-completion:2026-12-18 -->

## Problem and schema

Count each customer’s visits that had no transaction.

Dialect: **MySQL 8+**. The table names match the exercise; fixtures below are original teaching data. Run them in a disposable schema, not the LMS database.

```sql
CREATE TABLE Visits(visit_id INT PRIMARY KEY, customer_id INT);
CREATE TABLE Transactions(transaction_id INT PRIMARY KEY, visit_id INT, amount INT);
INSERT INTO Visits VALUES (1,5),(2,5),(3,8),(4,5);
INSERT INTO Transactions VALUES (10,1,40),(11,1,20);
```

## Complete answer

```sql
SELECT v.customer_id, COUNT(*) AS count_no_trans
FROM Visits v LEFT JOIN Transactions t ON t.visit_id = v.visit_id
WHERE t.transaction_id IS NULL GROUP BY v.customer_id;
```

## Code explanation and dry run

The outer join retains visits without a match. Filtering the non-null primary key of Transactions selects only those unmatched visits, then grouping counts visits per customer.

Expected rows for the fixture (row order is unspecified unless ORDER BY is present; `None` below represents SQL NULL):

```text
(5, 2)
(8, 1)
```

## Edge cases and complexity

Two transactions on one visit must not count as two missing visits. Test customers who always transact; they should be absent.

There is no universal runtime for a SQL statement: inspect EXPLAIN with actual row counts and indexes. A scan/group typically processes all relevant rows; sort-based grouping/window ranking can cost O(n log n) time and O(n) working space. Appropriate join-key indexes avoid repeated full scans. A nested-loop join without useful indexes can cost O(n*m). Confirm cardinality and ties before optimizing.

## Independent practice

Rebuild the query from the schema, predict the fixture result, then add a tie, missing relation or boundary case from the notes. Explain why each join, aggregate or window clause is necessary.

Reference for ranking semantics: [MySQL window functions](https://dev.mysql.com/doc/refman/8.4/en/window-function-descriptions.html). [Exercise 1581](https://leetcode.com/problems/customer-who-visited-but-did-not-make-any-transactions/). The answer and fixture are newly authored, not extracted from an editorial.
