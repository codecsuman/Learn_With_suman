---
{
  "schemaVersion": 1,
  "id": "java-core-java-control-flow-break-and-continue-in-nested-loops",
  "slug": "break-and-continue-in-nested-loops",
  "title": "18. Break and Continue in Nested Loops",
  "order": 18,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Control Flow"
  ],
  "role": "lesson",
  "topicGroup": "Control Flow",
  "difficulty": "intermediate"
}
---
## 18. Break and Continue in Nested Loops

### 18.1 Break Inside Nested Loop

```java
for (int i = 1; i <= 3; i++) {

    for (int j = 1; j <= 5; j++) {

        if (j == 3) {
            break;
        }

        System.out.println(i + " " + j);
    }
}
```

#### Output

```text
1 1
1 2
2 1
2 2
3 1
3 2
```

The `break` statement exits only the inner loop.

The outer loop continues normally.

### 18.2 Continue Inside Nested Loop

```java
for (int i = 1; i <= 2; i++) {

    for (int j = 1; j <= 4; j++) {

        if (j == 2) {
            continue;
        }

        System.out.println(i + " " + j);
    }
}
```

#### Output

```text
1 1
1 3
1 4
2 1
2 3
2 4
```

Only the inner iterations where `j == 2` are skipped.
