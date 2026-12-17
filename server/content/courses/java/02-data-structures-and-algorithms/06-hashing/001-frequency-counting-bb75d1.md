---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-hashing-frequency-counting-bb75d1dc4f",
  "slug": "frequency-counting",
  "title": "Frequency counting",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 7799,
  "sourceEndLine": 7830,
  "sourceHeading": "Frequency Counting"
}
---
### 6.1 Frequency Counting

Using frequency array
Best for a small fixed range of possible values.

```java
String s = "banana";

int[] count = new int[26];

for (int i = 0; i < s.length(); i++) {

    count[s.charAt(i) - 'a']++;
}
```

Using HashMap
Best when keys are arbitrary values.

```java
int[] arr = {1,2,1,3,2,1};

Map<Integer, Integer> frequency = new HashMap<>();

for (int num : arr) {

    frequency.put(
        num,
        frequency.getOrDefault(num, 0) + 1
    );
}
```

Character frequency counter
a
3
n
2
b
1
This demonstration ignores spaces and letter case.
