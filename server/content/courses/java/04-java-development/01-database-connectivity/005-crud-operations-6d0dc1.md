---
{
  "schemaVersion": 1,
  "id": "java-java-development-database-connectivity-crud-operations-6d0dc1b1f9",
  "slug": "crud-operations",
  "title": "CRUD operations",
  "order": 5,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 18792,
  "sourceEndLine": 18823,
  "sourceHeading": "CRUD operations"
}
---
### 5. CRUD operations

CRUD stands for Create, Read, Update and Delete.

| Operation | SQL | JDBC method |
| --- | --- | --- |
| Create | INSERT | executeUpdate() |
| Read | SELECT | executeQuery() |
| Update | UPDATE | executeUpdate() |
| Delete | DELETE | executeUpdate() |


### Create:

String sql =
        &quot;INSERT INTO employees(name, salary) VALUES (?, ?)&quot;;


```java
try (PreparedStatement ps = con.prepareStatement(sql)) {
    ps.setString(1, "Rahul");
    ps.setBigDecimal(2, new BigDecimal("30000.00"));
    ps.executeUpdate();
}
```


### Update:

String sql =
        &quot;UPDATE employees SET salary = ? WHERE id = ?&quot;;


```java
try (PreparedStatement ps = con.prepareStatement(sql)) {
    ps.setBigDecimal(1, new BigDecimal("40000.00"));
    ps.setInt(2, 1);
    ps.executeUpdate();
}
```


### Delete:


```java
String sql = "DELETE FROM employees WHERE id = ?";

try (PreparedStatement ps = con.prepareStatement(sql)) {
    ps.setInt(1, 1);
    ps.executeUpdate();
}
```
