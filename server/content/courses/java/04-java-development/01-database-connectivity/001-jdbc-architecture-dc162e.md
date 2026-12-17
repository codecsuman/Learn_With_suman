---
{
  "schemaVersion": 1,
  "id": "java-java-development-database-connectivity-jdbc-architecture-dc162e3dab",
  "slug": "jdbc-architecture",
  "title": "JDBC architecture",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 18690,
  "sourceEndLine": 18708,
  "sourceHeading": "JDBC architecture"
}
---
### 1. JDBC architecture

JDBC stands for Java Database Connectivity.

It is a Java API used to communicate with relational databases such as MySQL, PostgreSQL and Oracle Database.
Java application
JDBC API
DriverManager / DataSource
JDBC driver
MySQL / PostgreSQL / Oracle

### Important JDBC interfaces:


| Interface or class | Purpose |
| --- | --- |
| DriverManager | Obtain database connections |
| DataSource | Provides database connections |
| Connection | Represents an active database connection |
| Statement | Executes SQL |
| PreparedStatement | Executes parameterized SQL |
| CallableStatement | Calls stored procedures |
| ResultSet | Reads query results |
| SQLException | Represents database-related errors |
