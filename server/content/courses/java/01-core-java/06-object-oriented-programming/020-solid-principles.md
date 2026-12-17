---
{
  "schemaVersion": 1,
  "id": "java-core-java-object-oriented-programming-solid-principles",
  "slug": "solid-principles",
  "title": "20. SOLID Principles",
  "order": 20,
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
## 20. SOLID Principles

SOLID represents five object-oriented software design principles that help create maintainable, flexible and testable applications.

| Letter | Principle |
|---|---|
| S | Single Responsibility Principle |
| O | Open/Closed Principle |
| L | Liskov Substitution Principle |
| I | Interface Segregation Principle |
| D | Dependency Inversion Principle |

---

### 20.1 S — Single Responsibility Principle (SRP)

#### Definition

A class should have one primary responsibility and one reason to change.

#### Poor design

```java
class Employee {

    void calculateSalary() { }

    void saveToDatabase() { }

    void sendEmail() { }
}
```

This class handles salary calculations, database operations and email notifications.

#### Improved design

```java
class SalaryCalculator {

    void calculateSalary() {

        System.out.println("Calculating salary");
    }
}

class EmployeeRepository {

    void save() {

        System.out.println("Saving employee");
    }
}

class EmailService {

    void sendEmail() {

        System.out.println("Sending email");
    }
}
```

Each class has a clearly defined responsibility.

---

### 20.2 O — Open/Closed Principle (OCP)

#### Definition

Software components should be open for extension and closed for modification.

You should be able to add new behaviour without repeatedly changing stable existing business logic.

#### Poor design

```java
class PaymentService {

    void pay(String type) {

        if ("UPI".equals(type)) {

            System.out.println("UPI payment");

        } else if ("CARD".equals(type)) {

            System.out.println("Card payment");
        }
    }
}
```

Every new payment type requires modifying this method.

#### Improved design

```java
interface Payment {

    void pay();
}

class UPI implements Payment {

    public void pay() {

        System.out.println("UPI payment");
    }
}

class Card implements Payment {

    public void pay() {

        System.out.println("Card payment");
    }
}

class PaymentService {

    void process(Payment payment) {

        payment.pay();
    }
}
```

Adding another payment method:

```java
class Cash implements Payment {

    public void pay() {

        System.out.println("Cash payment");
    }
}
```

The existing `PaymentService` remains unchanged.

---

### 20.3 L — Liskov Substitution Principle (LSP)

#### Definition

A subclass should be usable wherever its parent type is expected without breaking the expected behaviour.

#### Poor design

```java
class Bird {

    void fly() {

        System.out.println("Flying");
    }
}

class Penguin extends Bird {

    @Override
    void fly() {

        throw new UnsupportedOperationException(
            "Penguins cannot fly"
        );
    }
}
```

Code expecting every bird to fly will fail when given a penguin.

#### Improved design

```java
class Bird {

    void eat() {

        System.out.println("Eating");
    }
}

interface Flyable {

    void fly();
}

class Sparrow extends Bird implements Flyable {

    public void fly() {

        System.out.println("Sparrow flying");
    }
}

class Penguin extends Bird {

    void swim() {

        System.out.println("Penguin swimming");
    }
}
```

Only birds capable of flying implement `Flyable`.

---

### 20.4 I — Interface Segregation Principle (ISP)

#### Definition

A class should not be forced to depend on methods it does not need.

#### Poor design

```java
interface Machine {

    void print();

    void scan();

    void fax();
}
```

A basic printer may only support printing.

#### Improved design

```java
interface Printable {

    void print();
}

interface Scannable {

    void scan();
}

interface Faxable {

    void fax();
}

class BasicPrinter implements Printable {

    public void print() {

        System.out.println("Printing");
    }
}

class AdvancedPrinter
        implements Printable, Scannable {

    public void print() {

        System.out.println("Printing");
    }

    public void scan() {

        System.out.println("Scanning");
    }
}
```

Each class implements only its required capabilities.

---

### 20.5 D — Dependency Inversion Principle (DIP)

#### Definition

High-level business logic and low-level implementations should depend on abstractions.

#### Poor design

```java
class EmailService {

    void send() {

        System.out.println("Email sent");
    }
}

class NotificationService {

    private EmailService email =
        new EmailService();

    void notifyUser() {

        email.send();
    }
}
```

`NotificationService` directly depends on `EmailService`.

#### Improved design

```java
interface MessageService {

    void send();
}

class EmailService implements MessageService {

    public void send() {

        System.out.println("Email sent");
    }
}

class SMSService implements MessageService {

    public void send() {

        System.out.println("SMS sent");
    }
}

class NotificationService {

    private final MessageService service;

    // Constructor dependency injection
    NotificationService(MessageService service) {

        this.service = service;
    }

    void notifyUser() {

        service.send();
    }
}

public class Main {

    public static void main(String[] args) {

        NotificationService emailNotification =
            new NotificationService(new EmailService());

        emailNotification.notifyUser();

        NotificationService smsNotification =
            new NotificationService(new SMSService());

        smsNotification.notifyUser();
    }
}
```

#### Output

```text
Email sent
SMS sent
```

This design also makes unit testing easier because a test implementation of `MessageService` can be supplied.

### 20.6 SOLID revision table

| Principle | Simple meaning |
|---|---|
| SRP | Keep one primary responsibility per class |
| OCP | Add new behaviour through extension |
| LSP | Subtypes must respect the parent contract |
| ISP | Create focused interfaces |
| DIP | Depend on abstractions |
