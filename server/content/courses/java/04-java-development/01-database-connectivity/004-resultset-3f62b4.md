---
{
  "schemaVersion": 1,
  "id": "java-java-development-database-connectivity-resultset-3f62b462bf",
  "slug": "resultset",
  "title": "ResultSet",
  "order": 4,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 18767,
  "sourceEndLine": 18791,
  "sourceHeading": "ResultSet"
}
---
### 4. ResultSet

ResultSet represents the records returned by a database query.
try (PreparedStatement ps =

```java
         con.prepareStatement("SELECT * FROM employees");

     ResultSet rs = ps.executeQuery()) {

    while (rs.next()) {

        int id = rs.getInt("id");
        String name = rs.getString("name");
        BigDecimal salary = rs.getBigDecimal("salary");

        System.out.println(
                id + " " + name + " " + salary);
    }
}
```


### Important methods:

- next()
- getInt()
- getString()
- getBigDecimal()
- getDate()
- getObject()
- close()
