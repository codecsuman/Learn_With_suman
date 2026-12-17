---
{
  "schemaVersion": 1,
  "id": "java-placement-computer-science-fundamentals-sql-customers-who-never-order-lc-183-50e429741a",
  "slug": "customers-who-never-order-lc-183",
  "title": "Customers Who Never Order — LC 183",
  "order": 8,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "SQL placement practice",
  "leetcode": 183,
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---


<!-- owner-authorized-completion:2026-12-18 -->

## Problem and schema

Return customers who have no order.

Dialect: **MySQL 8+**. The table names match the exercise; fixtures below are original teaching data. Run them in a disposable schema, not the LMS database.

```sql
CREATE TABLE Customers(id INT PRIMARY KEY, name VARCHAR(50));
CREATE TABLE Orders(id INT PRIMARY KEY, customerId INT);
INSERT INTO Customers VALUES (1,'Asha'),(2,'Ravi');
INSERT INTO Orders VALUES (8,1);
```

## Complete answer

```sql
SELECT c.name AS Customers FROM Customers c
WHERE NOT EXISTS (SELECT 1 FROM Orders o WHERE o.customerId = c.id);
```

## Code explanation and dry run

The correlated subquery asks whether any order belongs to the current customer. NOT EXISTS keeps only customers for whom no such row exists. It avoids NOT IN surprises when a subquery contains NULL.

Expected rows for the fixture (row order is unspecified unless ORDER BY is present; `None` below represents SQL NULL):

```text
('Ravi',)
```

## Edge cases and complexity

Test an empty Orders table and multiple orders per customer. An index on Orders(customerId) supports efficient existence checks.

There is no universal runtime for a SQL statement: inspect EXPLAIN with actual row counts and indexes. A scan/group typically processes all relevant rows; sort-based grouping/window ranking can cost O(n log n) time and O(n) working space. Appropriate join-key indexes avoid repeated full scans. A nested-loop join without useful indexes can cost O(n*m). Confirm cardinality and ties before optimizing.

## Independent practice

Rebuild the query from the schema, predict the fixture result, then add a tie, missing relation or boundary case from the notes. Explain why each join, aggregate or window clause is necessary.

Reference for ranking semantics: [MySQL window functions](https://dev.mysql.com/doc/refman/8.4/en/window-function-descriptions.html). [Exercise 183](https://leetcode.com/problems/customers-who-never-order/). The answer and fixture are newly authored, not extracted from an editorial.
