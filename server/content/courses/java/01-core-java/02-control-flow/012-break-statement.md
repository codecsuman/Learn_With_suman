---
{
  "schemaVersion": 1,
  "id": "java-core-java-control-flow-break-statement",
  "slug": "break-statement",
  "title": "12. Break Statement",
  "order": 12,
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
## 12. Break Statement

### 12.1 What is Break?

The `break` statement immediately terminates the nearest enclosing loop or switch statement when used without a label.

Execution continues with the next statement after that structure.

### 12.2 Syntax

```java
break;
```

### 12.3 Example

```java
public class Main {
    public static void main(String[] args) {

        for (int i = 1; i <= 10; i++) {

            if (i == 5) {
                break;
            }

            System.out.println(i);
        }

        System.out.println("Loop ended");
    }
}
```

#### Output

```text
1
2
3
4
Loop ended
```

#### Dry Run

| i | i == 5 | Action |
|---|---|---|
| 1 | false | Print 1 |
| 2 | false | Print 2 |
| 3 | false | Print 3 |
| 4 | false | Print 4 |
| 5 | true | Exit loop |

The remaining iterations are skipped entirely.

### 12.4 Real DSA Example — Linear Search

#### Problem

Find whether a target element exists inside an array.

```java
public class Main {
    public static void main(String[] args) {

        int[] arr = {10, 20, 30, 40, 50};

        int target = 30;

        int index = -1;

        for (int i = 0; i < arr.length; i++) {

            if (arr[i] == target) {

                index = i;

                break;
            }
        }

        if (index != -1) {

            System.out.println("Found at index: " + index);

        } else {

            System.out.println("Not found");
        }
    }
}
```

#### Output

```text
Found at index: 2
```

#### Dry Run

| i | arr[i] | Target | Match | Action |
|---|---|---|---|---|
| 0 | 10 | 30 | No | Continue |
| 1 | 20 | 30 | No | Continue |
| 2 | 30 | 30 | Yes | Store index and break |

#### Why use break?

Once we find the first matching element, further searching is unnecessary.

#### Complexity

| Case | Complexity |
|---|---|
| Best Case | O(1) |
| Average Case | O(n) |
| Worst Case | O(n) |
| Auxiliary Space | O(1) |
