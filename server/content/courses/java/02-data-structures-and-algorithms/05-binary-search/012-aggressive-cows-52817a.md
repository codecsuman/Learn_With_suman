---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-search-aggressive-cows-52817ae5fc",
  "slug": "aggressive-cows",
  "title": "Aggressive Cows",
  "order": 12,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 7577,
  "sourceEndLine": 7636,
  "sourceHeading": "Aggressive Cows"
}
---
### 5.12 Aggressive Cows

Place cows into stalls so that the minimum distance between any two cows is as large as possible.

Technique: Sorting + binary search for the largest feasible answer.

```java
static long aggressiveCows(int[] stalls, int cows) {

    Arrays.sort(stalls);

    long l = 0;

    long r = (long) stalls[stalls.length - 1]
           - stalls[0];

    while (l < r) {

        long m = l + (r - l + 1) / 2;

        if (canPlace(stalls, cows, m)) {

            l = m;

        } else {

            r = m - 1;
        }
    }

    return l;
}

static boolean canPlace(int[] stalls, int cows,
                        long distance) {

    int count = 1;

    int last = stalls[0];

    for (int i = 1; i < stalls.length; i++) {

        if ((long) stalls[i] - last >= distance) {

            count++;

            last = stalls[i];

            if (count >= cows) return true;
        }
    }

    return count >= cows;
}
```

Assumes at least two cows and enough stalls.

Example: [1,2,4,8,9], cows = 3.

Place cows at 1, 4 and 8.

Minimum distance = 3, the maximum possible minimum distance.

Time: O(n log n + n log D), where D is the coordinate range. Auxiliary space depends on sorting.
