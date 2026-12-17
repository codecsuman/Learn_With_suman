---
{
  "schemaVersion": 1,
  "id": "java-core-java-control-flow-break-vs-continue-vs-return",
  "slug": "break-vs-continue-vs-return",
  "title": "14. Break vs Continue vs Return",
  "order": 14,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Control Flow"
  ],
  "role": "lesson",
  "topicGroup": "Control Flow",
  "difficulty": "beginner"
}
---
## 14. Break vs Continue vs Return

| Feature | Break | Continue | Return |
|---|---|---|---|
| Exits current loop | Yes | No | Yes, as part of exiting method |
| Skips current iteration | Ends the loop | Yes | Ends the method |
| Used in switch | Yes | Only when targeting an enclosing loop | Yes |
| Used in loops | Yes | Yes | Yes |
| Terminates method | No | No | Yes |
| Can return a value | No | No | Yes |

#### Break Example

```java
for (int i = 1; i <= 5; i++) {

    if (i == 3) {
        break;
    }

    System.out.print(i + " ");
}
```

Output

```text
1 2
```

#### Continue Example

```java
for (int i = 1; i <= 5; i++) {

    if (i == 3) {
        continue;
    }

    System.out.print(i + " ");
}
```

Output

```text
1 2 4 5
```

#### Return Example

```java
public class Main {

    static void display() {

        for (int i = 1; i <= 5; i++) {

            if (i == 3) {
                return;
            }

            System.out.print(i + " ");
        }

        System.out.println("Loop finished");
    }

    public static void main(String[] args) {

        display();

        System.out.println("Main method continues");
    }
}
```

#### Output

```text
1 2 Main method continues
```

The `return` statement exits the entire `display()` method.
