---
{
  "schemaVersion": 1,
  "id": "java-java-technical-interview-preparation-interview-cod-oop-scenario-based-questions-07d533a96c",
  "slug": "oop-scenario-based-questions",
  "title": "OOP scenario-based questions",
  "order": 6,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 18467,
  "sourceEndLine": 18514,
  "sourceHeading": "OOP scenario-based questions"
}
---
### 6. OOP scenario-based questions

Scenario: Design a payment system
The system supports different payment methods without changing the checkout logic every time a payment method is added.

```java
interface Payment {
    void pay(double amount);
}

class UpiPayment implements Payment {

    public void pay(double amount) {
        System.out.println("UPI: " + amount);
    }
}

class CardPayment implements Payment {

    public void pay(double amount) {
        System.out.println("Card: " + amount);
    }
}

class Checkout {

    public void processPayment(
            Payment payment, double amount) {

        payment.pay(amount);
    }
}
```


### Usage:

Checkout checkout = new Checkout();


```java
checkout.processPayment(new UpiPayment(), 500);
checkout.processPayment(new CardPayment(), 1000);
```


### Concepts tested:

- Abstraction.
- Polymorphism.
- Dependency inversion.
- Strategy design pattern.
- Loose coupling.

### Additional scenarios:

- Design a library management system.
- Design a parking lot.
- Design an ATM.
- Design an employee management system.
- Design a shopping cart.
- Design an event registration system.
- Design a work order management system.
