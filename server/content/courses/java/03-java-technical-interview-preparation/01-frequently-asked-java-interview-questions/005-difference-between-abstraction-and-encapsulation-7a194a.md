---
{
  "schemaVersion": 1,
  "id": "java-java-technical-interview-preparation-frequently-as-difference-between-abstraction-and-encapsulat-7a194a353b",
  "slug": "difference-between-abstraction-and-encapsulation",
  "title": "Difference between abstraction and encapsulation",
  "order": 5,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 17834,
  "sourceEndLine": 17866,
  "sourceHeading": "Difference between abstraction and encapsulation"
}
---
### 5. Difference between abstraction and encapsulation


| Abstraction | Encapsulation |
| --- | --- |
| Hides implementation details | Protects and controls access to object state |
| Focuses on what an object does | Focuses on how data is accessed |
| Uses interfaces and abstract classes | Uses classes and access modifiers |
| Example: ATM withdrawal operation | Example: Private bank account balance |


### Abstraction example:


```java
interface Payment {
    void pay(double amount);
}

class CardPayment implements Payment {
    public void pay(double amount) {
        System.out.println("Paid: " + amount);
    }
}
```

The caller knows about the pay() operation without needing to understand its implementation.


### Encapsulation example:


```java
class BankAccount {
    private double balance;

    public void deposit(double amount) {
        if (amount > 0) {
            balance += amount;
        }
    }

    public double getBalance() {
        return balance;
    }
}
```

Here, balance cannot be directly modified from outside the class.
