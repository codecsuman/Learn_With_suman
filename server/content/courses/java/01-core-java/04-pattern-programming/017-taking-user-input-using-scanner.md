---
{
  "schemaVersion": 1,
  "id": "java-core-java-pattern-programming-taking-user-input-using-scanner",
  "slug": "taking-user-input-using-scanner",
  "title": "17. Taking User Input Using Scanner",
  "order": 17,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Pattern Programming"
  ],
  "role": "lesson",
  "topicGroup": "Pattern Programming",
  "difficulty": "intermediate"
}
---
## 17. Taking User Input Using Scanner

In placement coding rounds, you may have to take input dynamically.

Use the following structure.

```java
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        // Read number of rows
        int n = sc.nextInt();

        // Validate input
        if (n <= 0) {
            System.out.println("Invalid input");
            sc.close();
            return;
        }

        // Pattern logic
        for (int i = 1; i <= n; i++) {

            for (int j = 1; j <= i; j++) {
                System.out.print("* ");
            }

            System.out.println();
        }

        sc.close();
    }
}
```

#### Input

```text
4
```

#### Output

```text
*
* *
* * *
* * * *
```

For online coding assessments, follow the exact required input and output format. Avoid additional prompts or error messages unless requested.
