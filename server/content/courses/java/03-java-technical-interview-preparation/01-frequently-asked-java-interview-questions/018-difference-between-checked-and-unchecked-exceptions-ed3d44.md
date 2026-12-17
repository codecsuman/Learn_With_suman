---
{
  "schemaVersion": 1,
  "id": "java-java-technical-interview-preparation-frequently-as-difference-between-checked-and-unchecked-exce-ed3d4439da",
  "slug": "difference-between-checked-and-unchecked-exceptions",
  "title": "Difference between checked and unchecked exceptions",
  "order": 18,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 18117,
  "sourceEndLine": 18130,
  "sourceHeading": "Difference between checked and unchecked exceptions"
}
---
### 18. Difference between checked and unchecked exceptions


| Checked exceptions | Unchecked exceptions |
| --- | --- |
| Handling or declaration checked by compiler | No mandatory compiler-enforced handling |
| IOException | NullPointerException |
| SQLException | ArithmeticException |
| ClassNotFoundException | ArrayIndexOutOfBoundsException |


```java
// Checked exception
void readFile() throws IOException {
    FileReader file = new FileReader("data.txt");
    file.close();
}
// Unchecked exception
int result = 10 / 0;
```

Unchecked exceptions occur at runtime, as do checked exceptions; the distinction concerns compile-time handling requirements.
