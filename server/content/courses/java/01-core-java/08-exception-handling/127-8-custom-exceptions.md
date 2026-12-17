---
{
  "schemaVersion": 1,
  "id": "java-core-java-exception-handling-8-custom-exceptions",
  "slug": "8-custom-exceptions",
  "title": "8.8 Custom Exceptions",
  "order": 127,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Exception Handling"
  ],
  "role": "lesson",
  "topicGroup": "Exception Handling",
  "difficulty": "intermediate"
}
---
## 8.8 Custom Exceptions

### What is a Custom Exception?

A custom exception is a user-defined exception created for an application-specific condition.

### Real-World Examples

- InsufficientBalanceException
- InvalidAgeException
- UserNotFoundException
- InvalidPasswordException
- ProductOutOfStockException
- DuplicateEmailException

### Example — Bank Account Withdrawal

```java
// Create a custom checked exception
class InsufficientBalanceException extends Exception {

    public InsufficientBalanceException(String message) {

        super(message);
    }
}

class BankAccount {

    private int balance = 5000;

    public void withdraw(int amount)
            throws InsufficientBalanceException {

        // Validate withdrawal amount
        if (amount <= 0) {

            throw new IllegalArgumentException(
                "Amount must be positive"
            );
        }

        // Check available balance
        if (amount > balance) {

            throw new InsufficientBalanceException(
                "Insufficient account balance"
            );
        }

        // Deduct money
        balance -= amount;

        System.out.println("Withdrawal successful");
        System.out.println("Remaining balance = " + balance);
    }
}

public class Main {

    public static void main(String[] args) {

        BankAccount account = new BankAccount();

        try {

            account.withdraw(7000);

        } catch (InsufficientBalanceException e) {

            System.out.println(e.getMessage());
        }
    }
}
```

**Output**

```text
Insufficient account balance
```

### Dry Run

| Step | Operation | Result |
|---|---|---|
| 1 | Account created | Balance = 5000 |
| 2 | Withdrawal requested | Amount = 7000 |
| 3 | Check amount > balance | true |
| 4 | Throw custom exception | Exception created |
| 5 | Catch exception | Message displayed |
| 6 | Check remaining balance | 5000 |

### Custom Unchecked Exception

```java
class InvalidAgeException extends RuntimeException {

    public InvalidAgeException(String message) {
        super(message);
    }
}
```

| Parent Class | Exception Type |
|---|---|
| `Exception` directly | Checked |
| `RuntimeException` | Unchecked |
