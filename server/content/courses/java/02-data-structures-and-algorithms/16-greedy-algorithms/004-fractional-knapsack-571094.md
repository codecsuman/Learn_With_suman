---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-greedy-algorithms-fractional-knapsack-571094d48e",
  "slug": "fractional-knapsack",
  "title": "Fractional knapsack",
  "order": 4,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 13864,
  "sourceEndLine": 13886,
  "sourceHeading": "Fractional Knapsack"
}
---
### 16.4 Fractional Knapsack

Items may be divided into fractions. Sort by value-to-weight ratio in descending order.
Arrays.sort(items, (a, b) -&gt;
    Double.compare((double) b[1] / b[0],
                   (double) a[1] / a[0]));


```java
double profit = 0;

for (int[] item : items) {

    if (capacity == 0) break;

    int take = Math.min(capacity, item[0]);

    profit += take * ((double) item[1] / item[0]);

    capacity -= take;
}
```

Each item is [weight,value] with positive weight and nonnegative value.

Time: O(n log n).

This greedy ratio strategy is not generally correct for 0/1 knapsack.
