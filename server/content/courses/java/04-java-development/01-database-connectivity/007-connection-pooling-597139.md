---
{
  "schemaVersion": 1,
  "id": "java-java-development-database-connectivity-connection-pooling-597139b387",
  "slug": "connection-pooling",
  "title": "Connection pooling",
  "order": 7,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 18853,
  "sourceEndLine": 18874,
  "sourceHeading": "Connection pooling"
}
---
### 7. Connection pooling

Creating a new physical database connection for every request is inefficient. A connection pool maintains reusable connections.
Request A
Request B
Request C
Connection pool
C1
C2
C3
C4
C5

### 3 borrowed connections · 2 available connections

Database server

### Learn:

- DataSource.
- HikariCP.
- Maximum pool size.
- Connection timeout.
- Idle connections.
- Connection leaks.
- Returning connections to the pool.
JDBC practice project: Build a console-based employee management system with database CRUD, search, validation and transactions.
