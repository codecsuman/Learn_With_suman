---
{
  "schemaVersion": 1,
  "id": "java-core-java-methods-5-pass-by-value-in-java",
  "slug": "5-pass-by-value-in-java",
  "title": "5.5 Pass by Value in Java",
  "order": 5,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Methods"
  ],
  "role": "lesson",
  "topicGroup": "Methods",
  "difficulty": "intermediate"
}
---
## 5.5 Pass by Value in Java

This is one of the most important Java interview topics.

### 1. What is pass by value?

Pass by value means that a method receives a copy of the value supplied by the caller.

**Java always uses pass by value.**

This applies to both primitive values and object references.

---

### 2. Pass by value with primitive data types

```java
public class Main {

    static void change(int number) {

        number = 100;

        System.out.println("Inside method = " + number);
    }

    public static void main(String[] args) {

        int x = 10;

        change(x);

        System.out.println("Outside method = " + x);
    }
}
```

**Output**

```text
Inside method = 100
Outside method = 10
```

#### Step-by-step explanation

**Step 1**

```java
int x = 10;
```

The variable `x` stores 10.

**Step 2**

```java
change(x);
```

Java copies the value of `x` into the parameter `number`.

**Step 3**

```java
number = 100;
```

Only the local parameter changes.

**Step 4**

The method finishes. The original variable `x` remains unchanged.

#### Dry run

| Step | x | number |
|---|---:|---:|
| Before method call | 10 | — |
| Method called | 10 | 10 |
| After modification | 10 | 100 |
| Method finishes | 10 | — |

---

### 3. Why swapping two numbers using a method fails

```java
public class Main {

    static void swap(int a, int b) {

        int temp = a;

        a = b;

        b = temp;

        System.out.println("Inside = " + a + " " + b);
    }

    public static void main(String[] args) {

        int x = 10;
        int y = 20;

        swap(x, y);

        System.out.println("Outside = " + x + " " + y);
    }
}
```

**Output**

```text
Inside = 20 10
Outside = 10 20
```

The swap occurs only between the copied variables `a` and `b`.

---

### 4. Pass by value with arrays

Arrays are objects in Java. An array variable stores a reference to an array.

When passing an array, Java copies that reference.

```java
import java.util.Arrays;

public class Main {

    static void change(int[] arr) {

        arr[0] = 100;
    }

    public static void main(String[] args) {

        int[] numbers = {10, 20, 30};

        change(numbers);

        System.out.println(Arrays.toString(numbers));
    }
}
```

**Output**

```text
[100, 20, 30]
```

#### Why does the original array change?

Both reference variables point to the same array object.

```mermaid
flowchart LR
    A["numbers in main()"] --> C["Array object [10, 20, 30]"]
    B["arr in change()"] --> C
    C --> D["arr[0] = 100"]
    D --> E["Array becomes [100, 20, 30]"]
```

The method modifies the shared object's contents.

The reference itself was passed by value.

---

### 5. Reassigning an array reference

```java
import java.util.Arrays;

public class Main {

    static void change(int[] arr) {

        arr = new int[]{100, 200, 300};
    }

    public static void main(String[] args) {

        int[] numbers = {10, 20, 30};

        change(numbers);

        System.out.println(Arrays.toString(numbers));
    }
}
```

**Output**

```text
[10, 20, 30]
```

#### Why?

```java
arr = new int[]{100, 200, 300};
```

This creates a new array and changes the local parameter `arr` to reference it.

The original variable `numbers` still references the original array.

#### Important difference

| Operation | Original array affected? |
|---|---|
| `arr[0] = 100` | Yes |
| `arr[1] = 200` | Yes |
| `arr = new int[]{1, 2}` | No |
| `arr = null` | No |
| `Arrays.sort(arr)` | Yes |

---

### 6. Pass by value with objects

```java
class Student {

    String name;
}

public class Main {

    static void change(Student student) {

        student.name = "Rahul";
    }

    public static void main(String[] args) {

        Student s1 = new Student();

        s1.name = "Suman";

        change(s1);

        System.out.println(s1.name);
    }
}
```

**Output**

```text
Rahul
```

Both `s1` and `student` reference the same Student object.

---

### 7. Pass by value with Strings

```java
public class Main {

    static void change(String name) {

        name = "Rahul";
    }

    public static void main(String[] args) {

        String name = "Suman";

        change(name);

        System.out.println(name);
    }
}
```

**Output**

```text
Suman
```

The local parameter is reassigned to another String. The caller's reference remains unchanged.

Strings are also immutable, so their contents cannot be modified in place.

#### Interview-ready answer

> Java is always pass by value. For primitive data types, Java passes a copy of the primitive value. For objects, Java passes a copy of the reference value. A method can modify a mutable object's contents through that reference, but reassigning the parameter cannot change the caller's reference.
