---
{
  "schemaVersion": 1,
  "id": "java-placement-computer-science-fundamentals-dbms-indexing-7da387f95c",
  "slug": "indexing",
  "title": "Indexing",
  "order": 6,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 19419,
  "sourceEndLine": 19432,
  "sourceHeading": "Indexing"
}
---
### 6. Indexing

Indexes help databases locate records without scanning every row.

```sql
CREATE INDEX idx_employee_email
ON employees(email);
```


### Learn:

- B-tree indexes.
- Hash indexes.
- Unique indexes.
- Composite indexes.
- Clustered and non-clustered index concepts.
- Query execution plans.
- Index selectivity.
- Index maintenance overhead.
Indexes can improve reads but consume storage and add overhead to writes.
