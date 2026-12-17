---
{
  "schemaVersion": 1,
  "id": "java-java-technical-interview-preparation-interview-cod-exception-handling-scenarios-9112bfcba4",
  "slug": "exception-handling-scenarios",
  "title": "Exception handling scenarios",
  "order": 9,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 18575,
  "sourceEndLine": 18611,
  "sourceHeading": "Exception handling scenarios"
}
---
### 9. Exception handling scenarios

Scenario: Invalid bank withdrawal
class InsufficientBalanceException
        extends RuntimeException {

    InsufficientBalanceException(String message) {
        super(message);
    }
}


```java
class BankAccount {

    private int balance = 1000;

    public void withdraw(int amount) {

        if (amount <= 0) {
            throw new IllegalArgumentException(
                    "Invalid amount");
        }

        if (amount > balance) {
            throw new InsufficientBalanceException(
                    "Insufficient balance");
        }

        balance -= amount;
    }
}
```


### Other scenarios:

- File not found.
- Invalid user input.
- Database connection failure.
- Invalid product ID.
- Duplicate user registration.
- Failed payment.
- Invalid API request.
