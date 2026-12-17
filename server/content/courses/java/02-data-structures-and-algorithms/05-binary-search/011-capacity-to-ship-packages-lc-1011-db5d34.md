---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-search-capacity-to-ship-packages-lc-1011-db5d34a79d",
  "slug": "capacity-to-ship-packages-lc-1011",
  "title": "Capacity to Ship Packages — LC 1011",
  "order": 11,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 1011,
  "sourceStartLine": 7527,
  "sourceEndLine": 7576,
  "sourceHeading": "Capacity to Ship Packages — LC 1011"
}
---
### 5.11 Capacity to Ship Packages — LC 1011

Find the minimum shipping capacity required to ship packages within the given number of days, preserving order.


### Search bounds:

- Minimum capacity = maximum package weight.
- Maximum capacity = total weight.

```java
public int shipWithinDays(int[] weights, int days) {

    int l = 0;
    int r = 0;

    for (int w : weights) {

        l = Math.max(l, w);
        r += w;
    }

    while (l < r) {

        int m = l + (r - l) / 2;

        int needed = 1;
        int load = 0;

        for (int w : weights) {

            if (load + w > m) {

                needed++;
                load = 0;
            }

            load += w;
        }

        if (needed <= days) {

            r = m;

        } else {

            l = m + 1;
        }
    }

    return l;
}
```

Time: O(n log S), where S is total weight. Space: O(1).

This implementation uses the problem&#x27;s bounded integer constraints.
