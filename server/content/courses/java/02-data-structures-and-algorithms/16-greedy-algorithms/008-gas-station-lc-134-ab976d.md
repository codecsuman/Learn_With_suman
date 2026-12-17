---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-greedy-algorithms-gas-station-lc-134-ab976db091",
  "slug": "gas-station-lc-134",
  "title": "Gas Station — LC 134",
  "order": 8,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 134,
  "sourceStartLine": 13936,
  "sourceEndLine": 13960,
  "sourceHeading": "Gas Station — LC 134"
}
---
### 16.8 Gas Station — LC 134

If total fuel is sufficient, reset the candidate starting position whenever the running balance becomes negative.

```java
public int canCompleteCircuit(int[] gas, int[] cost) {

    int total = 0;
    int tank = 0;
    int start = 0;

    for (int i = 0; i < gas.length; i++) {

        int diff = gas[i] - cost[i];

        total += diff;
        tank += diff;

        if (tank < 0) {

            start = i + 1;
            tank = 0;
        }
    }

    return total < 0 ? -1 : start;
}
```

Time: O(n). Space: O(1).
