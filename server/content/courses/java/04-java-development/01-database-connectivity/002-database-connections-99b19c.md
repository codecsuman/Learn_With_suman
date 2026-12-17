---
{
  "schemaVersion": 1,
  "id": "java-java-development-database-connectivity-database-connections-99b19c1526",
  "slug": "database-connections",
  "title": "Database connections",
  "order": 2,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 18709,
  "sourceEndLine": 18744,
  "sourceHeading": "Database connections"
}
---
### 2. Database connections


### Example database:


```sql
CREATE DATABASE company;
```


USE company;


```sql
CREATE TABLE employees (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    salary DECIMAL(10, 2)
);
```


### Java connection:


```java
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;

public class Main {

    public static void main(String[] args)
            throws SQLException {

        String url =
                "jdbc:mysql://localhost:3306/company";

        try (Connection con =
                     DriverManager.getConnection(
                         url,
                         System.getenv("DB_USER"),
                         System.getenv("DB_PASSWORD")
                     )) {

            System.out.println("Database connected");
        }
    }
}
```

You must include the corresponding JDBC driver dependency in your project and configure the database credentials.
