---
{
  "schemaVersion": 1,
  "id": "java-core-java-object-oriented-programming-encapsulation",
  "slug": "encapsulation",
  "title": "9. Encapsulation",
  "order": 9,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Object-Oriented Programming"
  ],
  "role": "lesson",
  "topicGroup": "Object-Oriented Programming",
  "difficulty": "beginner"
}
---
## 9. Encapsulation

### 9.1 What is Encapsulation?

Encapsulation is the process of combining data and related methods inside a class while controlling access to the object's internal state.

It is commonly achieved using:

- Private variables
- Public methods
- Getters and setters
- Input validation
- Controlled business operations

#### Real-world example

Consider a bank account.

A customer should be able to:

- Deposit money
- Withdraw money
- Check their balance

The customer should not be able to directly assign any balance they want.

### 9.2 Without encapsulation

```java
class BankAccount {

    int balance;
}
```

```java
BankAccount account = new BankAccount();

account.balance = -5000;
```

This allows invalid account data.

### 9.3 With encapsulation

```java
class BankAccount {

    // Private data
    private int balance;

    // Constructor
    BankAccount(int balance) {

        if (balance < 0) {
            throw new IllegalArgumentException(
                "Invalid opening balance"
            );
        }

        this.balance = balance;
    }

    // Getter
    public int getBalance() {

        return balance;
    }

    // Deposit operation
    public void deposit(int amount) {

        if (amount > 0) {

            balance = Math.addExact(balance, amount);

        } else {

            System.out.println("Invalid amount");
        }
    }

    // Withdrawal operation
    public void withdraw(int amount) {

        if (amount > 0 && amount <= balance) {

            balance -= amount;

        } else {

            System.out.println("Invalid withdrawal");
        }
    }
}

public class Main {

    public static void main(String[] args) {

        BankAccount account = new BankAccount(5000);

        account.deposit(2000);

        account.withdraw(1000);

        System.out.println(account.getBalance());
    }
}
```

#### Output

```text
6000
```

#### Dry run

| Operation | Calculation | Balance |
|---|---|---:|
| Opening account | Initial amount | 5000 |
| Deposit | 5000 + 2000 | 7000 |
| Withdraw | 7000 − 1000 | 6000 |

The balance is private, so external code must use the available operations.

### 9.4 Getters and setters

```java
class Student {

    private String name;
    private int age;

    public String getName() {

        return name;
    }

    public void setName(String name) {

        this.name = name;
    }

    public int getAge() {

        return age;
    }

    public void setAge(int age) {

        if (age > 0) {

            this.age = age;

        } else {

            throw new IllegalArgumentException(
                "Age must be positive"
            );
        }
    }
}
```

#### Advantages of encapsulation

- Protects internal data
- Prevents invalid state
- Supports validation
- Reduces dependencies
- Improves maintainability
- Allows read-only properties

**Interview tip:** Encapsulation does not require getters and setters for every field. Providing only necessary operations often gives better control.
