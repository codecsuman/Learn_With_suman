---
{
  "schemaVersion": 1,
  "id": "java-core-java-object-oriented-programming-abstraction",
  "slug": "abstraction",
  "title": "14. Abstraction",
  "order": 14,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Object-Oriented Programming"
  ],
  "role": "lesson",
  "topicGroup": "Object-Oriented Programming",
  "difficulty": "intermediate"
}
---
## 14. Abstraction

### 14.1 What is Abstraction?

Abstraction is the process of exposing essential operations while hiding unnecessary implementation details.

#### Real-world example — ATM

When using an ATM, a customer performs operations such as:

1. Insert card.
2. Enter PIN.
3. Select withdrawal.
4. Enter amount.
5. Collect cash.

The customer does not need to understand database queries, network communication or internal transaction processing.

#### Abstraction in Java can be achieved using

- Abstract classes
- Interfaces

#### Example

```java
abstract class Payment {

    abstract void pay(int amount);
}

class UPI extends Payment {

    @Override
    void pay(int amount) {

        System.out.println("Paid by UPI: " + amount);
    }
}

class CreditCard extends Payment {

    @Override
    void pay(int amount) {

        System.out.println("Paid by Card: " + amount);
    }
}

public class Main {

    public static void main(String[] args) {

        Payment payment = new UPI();

        payment.pay(1000);

        payment = new CreditCard();

        payment.pay(2000);
    }
}
```

#### Output

```text
Paid by UPI: 1000
Paid by Card: 2000
```

The caller only needs to understand the `pay()` operation.
