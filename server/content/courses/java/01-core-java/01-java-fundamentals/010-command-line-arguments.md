---
{
  "schemaVersion": 1,
  "id": "java-core-java-java-fundamentals-command-line-arguments",
  "slug": "command-line-arguments",
  "title": "Command-line arguments",
  "order": 10,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Fundamentals"
  ],
  "role": "lesson",
  "topicGroup": "Java Fundamentals",
  "difficulty": "beginner"
}
---
## 10. Command-Line Arguments

### 10.1 What are Command-Line Arguments?

Command-line arguments are values provided to a Java application when launching it from a terminal.

They are received through the `String[] args` parameter.

```java
public static void main(String[] args)
```

### 10.2 Basic Example

```java
public class Main {

    public static void main(String[] args) {

        System.out.println(args[0]);

        System.out.println(args[1]);
    }
}
```

Compile

```bash
javac Main.java
```

Execute

```bash
java Main Hello Java
```

Output

```text
Hello
Java
```

#### Internal Representation

| Index | Value |
|---|---|
| args[0] | Hello |
| args[1] | Java |
| args.length | 2 |

### 10.3 Print All Command-Line Arguments

```java
public class Main {

    public static void main(String[] args) {

        for (int i = 0; i < args.length; i++) {

            System.out.println(args[i]);
        }
    }
}
```

Execute

```bash
java Main Java Python JavaScript MongoDB
```

Output

```text
Java
Python
JavaScript
MongoDB
```

### 10.4 Addition Using Command-Line Arguments

```java
public class Main {

    public static void main(String[] args) {

        int a = Integer.parseInt(args[0]);

        int b = Integer.parseInt(args[1]);

        int sum = a + b;

        System.out.println(sum);
    }
}
```

Execute

```bash
java Main 10 20
```

Output

```text
30
```

#### Why use Integer.parseInt()?

Command-line arguments are received as strings.

Without conversion:

```java
System.out.println(args[0] + args[1]);
```

Output

```text
1020
```

After conversion:

```java
int a = Integer.parseInt(args[0]);

int b = Integer.parseInt(args[1]);

System.out.println(a + b);
```

Output

```text
30
```

### 10.5 Passing a String With Spaces

```bash
java Main "Suman Roy"
```

```java
System.out.println(args[0]);
```

Output

```text
Suman Roy
```

### 10.6 Handling Missing Arguments

```java
public class Main {

    public static void main(String[] args) {

        if (args.length != 2) {

            System.out.println(
                "Please provide two numbers"
            );

            return;
        }

        try {

            int a = Integer.parseInt(args[0]);

            int b = Integer.parseInt(args[1]);

            System.out.println("Sum = " + ((long) a + b));

        } catch (NumberFormatException e) {

            System.out.println(
                "Please enter valid integers"
            );
        }
    }
}
```

#### Test Cases

| Command | Output |
|---|---|
| `java Main 10 20` | Sum = 30 |
| `java Main 100 200` | Sum = 300 |
| `java Main` | Please provide two numbers |
| `java Main 10` | Please provide two numbers |
| `java Main abc 10` | Please enter valid integers |

### 10.7 Scanner vs Command-Line Arguments

| Feature | Scanner | Command-line arguments |
|---|---|---|
| Input time | During execution | During program launch |
| Input source | Standard input or another source | Launcher arguments |
| Numeric conversion | Built-in methods | Manual parsing |
| Interactive | Yes, with standard input | No |
| Suitable for | Interactive applications | Scripts and configuration |
