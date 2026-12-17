---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-mathematics-and-num-factorial-trailing-zeroes-lc-172-495592fa9d",
  "slug": "factorial-trailing-zeroes-lc-172",
  "title": "Factorial Trailing Zeroes — LC 172",
  "order": 10,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 172,
  "sourceStartLine": 16468,
  "sourceEndLine": 16487,
  "sourceHeading": "Factorial Trailing Zeroes — LC 172"
}
---
### 20.10 Factorial Trailing Zeroes — LC 172

A trailing zero is formed by a factor pair of 2 and 5. Since factors of 2 occur more frequently in factorials, count the factors of 5.

```java
public int trailingZeroes(int n) {

    int count = 0;

    while (n > 0) {

        n /= 5;

        count += n;
    }

    return count;
}
```


### For 100!:


### 100 / 5 = 20


### 100 / 25 = 4

Total = 24
Time: O(log₅ n). Space: O(1).
