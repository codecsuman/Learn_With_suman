---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-dynamic-programming-18-9-0-1-knapsack",
  "slug": "18-9-0-1-knapsack",
  "title": "18.9 0/1 Knapsack",
  "order": 49,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Dynamic Programming",
  "difficulty": "intermediate"
}
---
## 18.9 0/1 Knapsack

Each item can be selected at most once.

```java
static int knapsack(
    int[] weights,
    int[] values,
    int capacity
) {

    int[] dp = new int[capacity + 1];

    for (int i = 0; i < weights.length; i++) {

        for (int w = capacity; w >= weights[i]; w--) {

            dp[w] = Math.max(

                dp[w],

                values[i] + dp[w - weights[i]]
            );
        }
    }

    return dp[capacity];
}
```

### 0/1 versus Unbounded Knapsack

| Feature | 0/1 | Unbounded |
|---|---|---|
| Item reuse | Once | Unlimited |
| Capacity loop | Backward | Forward |
| Typical problem | Select items | Coin change |
