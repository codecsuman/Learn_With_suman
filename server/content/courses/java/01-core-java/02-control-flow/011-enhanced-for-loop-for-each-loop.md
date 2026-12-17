---
{
  "schemaVersion": 1,
  "id": "java-core-java-control-flow-enhanced-for-loop-for-each-loop",
  "slug": "enhanced-for-loop-for-each-loop",
  "title": "11. Enhanced For Loop (For-Each Loop)",
  "order": 11,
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
## 11. Enhanced For Loop (For-Each Loop)

### 11.1 What is an Enhanced For Loop?

The enhanced for loop was introduced in Java 5.

It provides a simple way to traverse elements of arrays and objects implementing `Iterable`, including common Java collections.

### 11.2 Syntax

```java
for (dataType variable : arrayOrCollection) {

    // Use the current element

}
```

The `:` symbol can be understood as **in**.

```java
for (int num : numbers)
```

Read this as “For every integer `num` in `numbers`.”

### 11.3 Example — Traversing an Array

```java
public class Main {
    public static void main(String[] args) {

        int[] numbers = {10, 20, 30, 40, 50};

        for (int num : numbers) {

            System.out.println(num);
        }
    }
}
```

#### Output

```text
10
20
30
40
50
```

#### Dry Run

| Iteration | Current Element | num | Output |
|---|---|---|---|
| 1 | numbers[0] | 10 | 10 |
| 2 | numbers[1] | 20 | 20 |
| 3 | numbers[2] | 30 | 30 |
| 4 | numbers[3] | 40 | 40 |
| 5 | numbers[4] | 50 | 50 |

### 11.4 Traditional For vs Enhanced For

#### Traditional for loop

```java
int[] arr = {10, 20, 30};

for (int i = 0; i < arr.length; i++) {

    System.out.println(arr[i]);
}
```

#### Enhanced for loop

```java
int[] arr = {10, 20, 30};

for (int num : arr) {

    System.out.println(num);
}
```

Both produce the same output.

### 11.5 Sum of Array Elements

```java
public class Main {
    public static void main(String[] args) {

        int[] arr = {10, 20, 30, 40};

        int sum = 0;

        for (int num : arr) {

            sum += num;
        }

        System.out.println(sum);
    }
}
```

#### Output

```text
100
```

#### Dry Run

| num | Previous Sum | New Sum |
|---|---|---|
| 10 | 0 | 10 |
| 20 | 10 | 30 |
| 30 | 30 | 60 |
| 40 | 60 | 100 |

### 11.6 Find the Largest Element

```java
public class Main {
    public static void main(String[] args) {

        int[] arr = {12, 45, 7, 89, 34};

        // Assume array is non-empty
        int max = arr[0];

        for (int num : arr) {

            if (num > max) {
                max = num;
            }
        }

        System.out.println("Largest: " + max);
    }
}
```

#### Output

```text
Largest: 89
```

#### Dry Run

| num | Previous Max | Condition | New Max |
|---|---|---|---|
| 12 | 12 | 12 > 12 → false | 12 |
| 45 | 12 | 45 > 12 → true | 45 |
| 7 | 45 | 7 > 45 → false | 45 |
| 89 | 45 | 89 > 45 → true | 89 |
| 34 | 89 | 34 > 89 → false | 89 |

#### Complexity

- Time Complexity — O(n)
- Auxiliary Space Complexity — O(1)

### 11.7 Enhanced For Loop With ArrayList

```java
import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {

        ArrayList<String> names = new ArrayList<>();

        names.add("Rahul");
        names.add("Amit");
        names.add("Suman");

        for (String name : names) {

            System.out.println(name);
        }
    }
}
```

#### Output

```text
Rahul
Amit
Suman
```

### 11.8 Can We Modify Array Elements Using Enhanced For?

Consider the following example.

```java
int[] arr = {10, 20, 30};

for (int num : arr) {

    num = num * 2;
}

for (int num : arr) {

    System.out.println(num);
}
```

#### Output

```text
10
20
30
```

#### Why?

The variable `num` receives a copy of each primitive value.

Changing `num` only changes the local variable.

To update the original array, use an index.

```java
int[] arr = {10, 20, 30};

for (int i = 0; i < arr.length; i++) {

    arr[i] = arr[i] * 2;
}

for (int num : arr) {

    System.out.println(num);
}
```

#### Output

```text
20
40
60
```

For objects, the enhanced for loop copies the reference. You can modify a mutable object's internal state through that reference, but reassigning the loop variable does not replace the original element.

### 11.9 Traditional For vs Enhanced For Comparison

| Feature | Traditional For | Enhanced For |
|---|---|---|
| Index access | Yes | No built-in index |
| Reverse traversal | Easy | No direct reverse control |
| Replace array elements | Yes | No direct replacement |
| Custom step size | Yes | No |
| Readability | More syntax | Simpler |
| Array traversal | Yes | Yes |
| Collection traversal | Depends on collection | Yes for Iterable |
| Break and continue | Yes | Yes |
