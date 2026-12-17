---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-stack-and-queue-online-stock-span-lc-901-8d8e65741e",
  "slug": "online-stock-span-lc-901",
  "title": "Online Stock Span — LC 901",
  "order": 14,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 901,
  "sourceStartLine": 12028,
  "sourceEndLine": 12053,
  "sourceHeading": "Online Stock Span — LC 901"
}
---
### 11.16 Online Stock Span — LC 901

Store price-span pairs in a decreasing monotonic stack.

```java
class StockSpanner {

    Deque<int[]> stack = new ArrayDeque<>();

    public int next(int price) {

        int span = 1;

        while (!stack.isEmpty() &&
               stack.peek()[0] <= price) {

            span += stack.pop()[1];
        }

        stack.push(new int[]{price, span});

        return span;
    }
}
```

Prices: [100,80,60,70,60,75,85]

Spans: [1,1,1,2,1,4,6].

Amortized time: O(1) per call. Space: O(n).
