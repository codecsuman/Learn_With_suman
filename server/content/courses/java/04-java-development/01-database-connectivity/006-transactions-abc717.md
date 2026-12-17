---
{
  "schemaVersion": 1,
  "id": "java-java-development-database-connectivity-transactions-abc7171e5b",
  "slug": "transactions",
  "title": "Transactions",
  "order": 6,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 18824,
  "sourceEndLine": 18852,
  "sourceHeading": "Transactions"
}
---
### 6. Transactions

A transaction groups database operations into one logical unit.

For example, a bank transfer should debit one account and credit another account as a single transaction.

```java
con.setAutoCommit(false);

try {
    debitAccount(con, senderId, amount);
    creditAccount(con, receiverId, amount);

    con.commit();

} catch (Exception e) {

    con.rollback();
    throw e;

} finally {

    con.setAutoCommit(true);
}
```

The debit and credit methods represent application-specific operations that must validate account state and perform safe database updates.


### ACID properties:


| Property | Meaning |
| --- | --- |
| Atomicity | All operations succeed or none are committed |
| Consistency | Database rules remain satisfied |
| Isolation | Concurrent transactions are controlled |
| Durability | Committed changes survive failures |
