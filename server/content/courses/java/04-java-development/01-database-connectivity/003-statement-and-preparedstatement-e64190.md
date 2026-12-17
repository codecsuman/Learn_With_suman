---
{
  "schemaVersion": 1,
  "id": "java-java-development-database-connectivity-statement-and-preparedstatement-e64190a057",
  "slug": "statement-and-preparedstatement",
  "title": "Statement and PreparedStatement",
  "order": 3,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 18745,
  "sourceEndLine": 18766,
  "sourceHeading": "Statement and PreparedStatement"
}
---
### 3. Statement and PreparedStatement


| Statement | PreparedStatement |
| --- | --- |
| Executes a SQL string | Executes parameterized SQL |
| Suitable for fixed queries | Suitable for queries containing input |
| Unsafe if input is concatenated | Helps prevent SQL injection when parameters are bound |
| May be repeatedly parsed | Can reuse prepared SQL |

String sql =
        &quot;SELECT * FROM employees WHERE id = ?&quot;;

try (PreparedStatement ps =

```java
         con.prepareStatement(sql)) {

    ps.setInt(1, 10);

    try (ResultSet rs = ps.executeQuery()) {

        while (rs.next()) {
            System.out.println(rs.getString("name"));
        }
    }
}
```

Never concatenate untrusted user input into SQL queries.
