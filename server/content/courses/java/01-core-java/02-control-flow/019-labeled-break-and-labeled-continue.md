---
{
  "schemaVersion": 1,
  "id": "java-core-java-control-flow-labeled-break-and-labeled-continue",
  "slug": "labeled-break-and-labeled-continue",
  "title": "19. Labeled Break and Labeled Continue",
  "order": 19,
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
## 19. Labeled Break and Labeled Continue

Java allows us to assign labels to loops to control which loop should be exited or continued.

### 19.1 Labeled Break

```java
public class Main {
    public static void main(String[] args) {

        outer:

        for (int i = 1; i <= 3; i++) {

            for (int j = 1; j <= 3; j++) {

                if (i == 2 && j == 2) {

                    break outer;
                }

                System.out.println(i + " " + j);
            }
        }

        System.out.println("Finished");
    }
}
```

#### Output

```text
1 1
1 2
1 3
2 1
Finished
```

When `i == 2` and `j == 2`, `break outer` exits the labeled outer loop, ending both loops.

### 19.2 Labeled Continue

```java
public class Main {
    public static void main(String[] args) {

        outer:

        for (int i = 1; i <= 3; i++) {

            for (int j = 1; j <= 3; j++) {

                if (j == 2) {

                    continue outer;
                }

                System.out.println(i + " " + j);
            }
        }
    }
}
```

#### Output

```text
1 1
2 1
3 1
```

When `j` becomes 2, Java skips the remaining inner loop operations and proceeds to the outer loop's update expression.
