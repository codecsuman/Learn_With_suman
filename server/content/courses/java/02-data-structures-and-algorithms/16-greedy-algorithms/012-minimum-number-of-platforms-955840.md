---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-greedy-algorithms-minimum-number-of-platforms-9558403987",
  "slug": "minimum-number-of-platforms",
  "title": "Minimum Number of Platforms",
  "order": 12,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 14016,
  "sourceEndLine": 14045,
  "sourceHeading": "Minimum Number of Platforms"
}
---
### 16.12 Minimum Number of Platforms

Sort arrival and departure times separately.

```java
static int platforms(int[] arr, int[] dep) {

    Arrays.sort(arr);
    Arrays.sort(dep);

    int i = 0, j = 0;
    int current = 0, max = 0;

    while (i < arr.length) {

        if (arr[i] <= dep[j]) {

            current++;
            max = Math.max(max, current);
            i++;

        } else {

            current--;
            j++;
        }
    }

    return max;
}
```

This treats simultaneous arrival and departure as requiring separate platforms. It assumes valid matching train schedules.

Time: O(n log n).
