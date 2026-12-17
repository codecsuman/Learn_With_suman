---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-hashing-largest-subarray-with-zero-sum-e29e391944",
  "slug": "largest-subarray-with-zero-sum",
  "title": "Largest subarray with zero sum",
  "order": 11,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 8213,
  "sourceEndLine": 8258,
  "sourceHeading": "Largest Subarray with Zero Sum"
}
---
### 6.11 Largest Subarray with Zero Sum

Technique: Prefix sum + HashMap storing first occurrence of each prefix.

If two prefix sums are equal, the elements between them sum to zero.

```java
static int maxZeroSumLength(int[] arr) {

    Map<Long, Integer> map = new HashMap<>();

    map.put(0L, -1);

    long sum = 0;

    int max = 0;

    for (int i = 0; i < arr.length; i++) {

        sum += arr[i];

        if (map.containsKey(sum)) {

            max = Math.max(max, i - map.get(sum));

        } else {

            map.put(sum, i);
        }
    }

    return max;
}
```


### Dry run

Input: [15,-2,2,-8,1,7,10,23]

| Index | Value | Prefix sum | Longest zero-sum length |
| --- | --- | --- | --- |
| 0 | 15 | 15 | 0 |
| 1 | -2 | 13 | 0 |
| 2 | 2 | 15 | 2 |
| 3 | -8 | 7 | 2 |
| 4 | 1 | 8 | 2 |
| 5 | 7 | 15 | 5 |
| 6 | 10 | 25 | 5 |
| 7 | 23 | 48 | 5 |

Answer: 5, from [-2,2,-8,1,7].

Time: O(n) average. Space: O(n).

Always preserve the first occurrence of a prefix sum when searching for the longest subarray.
