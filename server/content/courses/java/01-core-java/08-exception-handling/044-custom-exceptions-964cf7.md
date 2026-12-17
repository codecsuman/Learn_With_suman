---
{
  "schemaVersion": 1,
  "id": "java-core-java-exception-handling-custom-exceptions-964cf751b3",
  "slug": "custom-exceptions",
  "title": "Custom Exceptions",
  "order": 44,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 485,
  "sourceEndLine": 680,
  "sourceHeading": "Custom Exceptions"
}
---
### 6. Custom Exceptions


### 6.1 What is a custom exception?

A custom exception is a user-defined exception class created to represent a specific application error or business rule.

Java provides predefined exceptions, but they may not always communicate application-specific problems clearly.
Real-world examples

| Application | Custom exception |
| --- | --- |
| Banking system | InsufficientBalanceException |
| Online shopping | OutOfStockException |
| Login system | InvalidCredentialsException |
| Registration system | InvalidAgeException |
| Event booking system | EventFullException |
| Property management system | DuplicatePropertyException |


### 6.2 Custom checked exception

Extend the Exception class.

```java
class InvalidAgeException extends Exception {

    public InvalidAgeException(String message) {

        super(message);
    }
}
```

Understanding the code
class InvalidAgeException extends Exception
Creates a custom exception that inherits the properties and methods of Java&#x27;s Exception class.
public InvalidAgeException(String message)
Creates a constructor that accepts an error message.
super(message);
Calls the parent class constructor and stores the error message.
Complete program

```java
class InvalidAgeException extends Exception {

    public InvalidAgeException(String message) {

        super(message);
    }
}

public class Main {

    static void validateAge(int age)
            throws InvalidAgeException {

        if (age < 18) {

            throw new InvalidAgeException(
                "Age must be at least 18"
            );
        }

        System.out.println("Registration successful");
    }

    public static void main(String[] args) {

        try {

            validateAge(16);

        } catch (InvalidAgeException e) {

            System.out.println(e.getMessage());
        }
    }
}
```


### Output:

Age must be at least 18

### 6.3 Custom unchecked exception

Extend the RuntimeException class.

```java
class InvalidAmountException extends RuntimeException {

    public InvalidAmountException(String message) {

        super(message);
    }
}
```


### Example


```java
class InvalidAmountException extends RuntimeException {

    public InvalidAmountException(String message) {

        super(message);
    }
}

public class Main {

    static void deposit(int amount) {

        if (amount <= 0) {

            throw new InvalidAmountException(
                "Amount must be greater than zero"
            );
        }

        System.out.println("Deposit successful");
    }

    public static void main(String[] args) {

        try {

            deposit(-500);

        } catch (InvalidAmountException e) {

            System.out.println(e.getMessage());
        }
    }
}
```

Unlike checked exceptions, deposit() does not need to declare throws InvalidAmountException.

### 6.4 Real-world example: Banking application


```java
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
                "Invalid withdrawal amount"
            );
        }

        // Check available balance
        if (amount > balance) {

            throw new InsufficientBalanceException(
                "Insufficient account balance"
            );
        }

        // Deduct amount
        balance -= amount;

        System.out.println("Withdrawal successful");
    }

    public int getBalance() {

        return balance;
    }
}

public class Main {
    public static void main(String[] args) {

        BankAccount account = new BankAccount();

        try {

            account.withdraw(7000);

        } catch (InsufficientBalanceException e) {

            System.out.println(e.getMessage());

        } catch (IllegalArgumentException e) {

            System.out.println(e.getMessage());
        }

        System.out.println(
            "Remaining balance: " + account.getBalance()
        );
    }
}
```


### Output:

Insufficient account balance
Remaining balance: 5000
Interactive dry run
BankAccount.withdraw(amount)₹5,000
Initial account balanceWithdrawal amount (₹)200050007000-5000
InsufficientBalanceException
Insufficient account balance
Remaining balance
₹5,000
Each simulation starts with a fresh balance of ₹5,000.
Custom checked vs custom unchecked exceptions

| Checked custom exception | Unchecked custom exception |
| --- | --- |
| Extends Exception | Extends RuntimeException |
| Handling or declaration required | Handling optional |
| Useful when callers should explicitly address a failure | Useful for invalid arguments and contract violations |
| InsufficientBalanceException | InvalidAmountException |
