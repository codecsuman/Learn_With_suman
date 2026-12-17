---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-search-koko-eating-bananas-lc-875-e0004cdc08",
  "slug": "koko-eating-bananas-lc-875",
  "title": "Koko Eating Bananas — LC 875",
  "order": 10,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 875,
  "sourceStartLine": 7482,
  "sourceEndLine": 7526,
  "sourceHeading": "Koko Eating Bananas — LC 875"
}
---
### 5.10 Koko Eating Bananas — LC 875

Find the minimum eating speed that finishes all piles within h hours.

```java
public int minEatingSpeed(int[] piles, int h) {

    int l = 1;
    int r = 0;

    for (int pile : piles) {

        r = Math.max(r, pile);
    }

    while (l < r) {

        int m = l + (r - l) / 2;

        long hours = 0;

        for (int pile : piles) {

            hours += (pile + (long) m - 1) / m;
        }

        if (hours <= h) {

            r = m;

        } else {

            l = m + 1;
        }
    }

    return l;
}
```


### Given [3,6,7,11], h = 8:


| Speed | Required hours | Feasible? |
| --- | --- | --- |
| 1 | 27 | No |
| 2 | 15 | No |
| 3 | 10 | No |
| 4 | 8 | Yes |
| 5 | 8 | Yes |

Minimum speed: 4.

Time: O(n log M), where M is the largest pile. Space: O(1).
