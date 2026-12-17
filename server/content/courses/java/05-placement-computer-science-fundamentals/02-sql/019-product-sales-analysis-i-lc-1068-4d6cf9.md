---
{
  "schemaVersion": 1,
  "id": "java-placement-computer-science-fundamentals-sql-product-sales-analysis-i-lc-1068-4d6cf96b43",
  "slug": "product-sales-analysis-i-lc-1068",
  "title": "Product Sales Analysis I — LC 1068",
  "order": 19,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "SQL placement practice",
  "leetcode": 1068,
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---


<!-- owner-authorized-completion:2026-12-18 -->

## Problem and schema

Return product name, sale year and price for every sales row.

Dialect: **MySQL 8+**. The table names match the exercise; fixtures below are original teaching data. Run them in a disposable schema, not the LMS database.

```sql
CREATE TABLE Product(product_id INT PRIMARY KEY, product_name VARCHAR(50));
CREATE TABLE Sales(sale_id INT, product_id INT, year INT, quantity INT, price INT, PRIMARY KEY(sale_id,year));
INSERT INTO Product VALUES (1,'Keyboard');
INSERT INTO Sales VALUES (1,1,2024,2,500),(2,1,2025,3,450);
```

## Complete answer

```sql
SELECT p.product_name, s.year, s.price FROM Sales s JOIN Product p ON p.product_id = s.product_id;
```

## Code explanation and dry run

Join the foreign key to its product row, then project the requested columns. Do not aggregate repeated product sales or multiply price by quantity; the requested price is the stored unit price.

Expected rows for the fixture (row order is unspecified unless ORDER BY is present; `None` below represents SQL NULL):

```text
('Keyboard', 2024, 500)
('Keyboard', 2025, 450)
```

## Edge cases and complexity

Repeated sales must remain separate rows. Product ID is unique, so the join does not multiply each sale.

There is no universal runtime for a SQL statement: inspect EXPLAIN with actual row counts and indexes. A scan/group typically processes all relevant rows; sort-based grouping/window ranking can cost O(n log n) time and O(n) working space. Appropriate join-key indexes avoid repeated full scans. A nested-loop join without useful indexes can cost O(n*m). Confirm cardinality and ties before optimizing.

## Independent practice

Rebuild the query from the schema, predict the fixture result, then add a tie, missing relation or boundary case from the notes. Explain why each join, aggregate or window clause is necessary.

Reference for ranking semantics: [MySQL window functions](https://dev.mysql.com/doc/refman/8.4/en/window-function-descriptions.html). [Exercise 1068](https://leetcode.com/problems/product-sales-analysis-i/). The answer and fixture are newly authored, not extracted from an editorial.
