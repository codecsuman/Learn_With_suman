---
{
  "schemaVersion": 1,
  "id": "java-placement-computer-science-fundamentals-dbms-database-keys-d3562d8654",
  "slug": "database-keys",
  "title": "Database keys",
  "order": 2,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 19355,
  "sourceEndLine": 19377,
  "sourceHeading": "Database keys"
}
---
### 2. Database keys


| Key | Explanation |
| --- | --- |
| Super key | Any set of attributes that uniquely identifies a record |
| Candidate key | Minimal super key |
| Primary key | Selected candidate key |
| Alternate key | Candidate key not selected as primary |
| Foreign key | References a key in another or the same table |
| Composite key | Key consisting of multiple columns |
| Unique constraint | Enforces uniqueness under database-specific null rules |


### Example:


```sql
CREATE TABLE departments (
    id INT PRIMARY KEY,
    name VARCHAR(100) UNIQUE
);
```



```sql
CREATE TABLE employees (
    id INT PRIMARY KEY,
    email VARCHAR(100) UNIQUE,
    name VARCHAR(100),
    department_id INT,
    FOREIGN KEY (department_id)
        REFERENCES departments(id)
);
```
