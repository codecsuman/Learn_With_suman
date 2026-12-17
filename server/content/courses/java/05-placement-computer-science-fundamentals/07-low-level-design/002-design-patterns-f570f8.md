---
{
  "schemaVersion": 1,
  "id": "java-placement-computer-science-fundamentals-low-level--design-patterns-f570f8c134",
  "slug": "design-patterns",
  "title": "Design patterns",
  "order": 2,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 19886,
  "sourceEndLine": 19945,
  "sourceHeading": "Design patterns"
}
---
### 2. Design patterns

Creational patterns

| Pattern | Purpose |
| --- | --- |
| Singleton | Control instance creation |
| Factory Method | Delegate object creation |
| Abstract Factory | Create related object families |
| Builder | Construct complex objects |
| Prototype | Create objects by copying existing objects |

Structural patterns

| Pattern | Purpose |
| --- | --- |
| Adapter | Connect incompatible interfaces |
| Decorator | Add behavior dynamically |
| Facade | Simplify a complex subsystem |
| Proxy | Control access to another object |
| Composite | Represent tree-structured objects |

Behavioral patterns

| Pattern | Purpose |
| --- | --- |
| Strategy | Select interchangeable behavior |
| Observer | Notify subscribers about changes |
| Command | Represent requests as objects |
| State | Change behavior according to state |
| Chain of Responsibility | Pass requests through handlers |
| Template Method | Define a reusable algorithm structure |

Factory pattern example

```java
interface Notification {
    void send(String message);
}

class EmailNotification implements Notification {

    public void send(String message) {
        System.out.println("Email: " + message);
    }
}

class SmsNotification implements Notification {

    public void send(String message) {
        System.out.println("SMS: " + message);
    }
}

class NotificationFactory {

    static Notification create(String type) {

        return switch (type) {
            case "EMAIL" -> new EmailNotification();
            case "SMS" -> new SmsNotification();
            default -> throw new IllegalArgumentException(
                    "Invalid notification type");
        };
    }
}
```


### Usage:

Notification notification =

```java
        NotificationFactory.create("EMAIL");

notification.send("Registration successful");
```

This is a simple factory implementation.
