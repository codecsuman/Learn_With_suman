---
{
  "schemaVersion": 1,
  "id": "java-java-technical-interview-preparation-interview-cod-java-error-finding-questions-e166ed0c5f",
  "slug": "java-error-finding-questions",
  "title": "Java error-finding questions",
  "order": 3,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 18395,
  "sourceEndLine": 18424,
  "sourceHeading": "Java error-finding questions"
}
---
### 3. Java error-finding questions

Question: Find the array error

```java
int[] arr = {10, 20, 30};

for (int i = 0; i <= arr.length; i++) {
    System.out.println(arr[i]);
}
```

Error: ArrayIndexOutOfBoundsException.


### Correct code:


```java
for (int i = 0; i < arr.length; i++) {
    System.out.println(arr[i]);
}
```

Question: Find the String comparison error

```java
String s1 = new String("Java");
String s2 = new String("Java");

if (s1 == s2) {
    System.out.println("Same");
}
```


### Correct condition:


```java
if (s1.equals(s2)) {
    System.out.println("Same");
}
```

Question: Find the integer division error

```java
double result = 5 / 2;
```

Result is 2.0, not 2.5.


### Correct code:


```java
double result = 5.0 / 2;
```
