---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-dynamic-programming-number-of-longest-increasing-subsequences-lc--e8ac715ffb",
  "slug": "number-of-longest-increasing-subsequences-lc-673",
  "title": "Number of Longest Increasing Subsequences — LC 673",
  "order": 31,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "Advanced DP",
  "leetcode": 673,
  "sourceStartLine": 15716,
  "sourceEndLine": 15743,
  "sourceHeading": "Number of Longest Increasing Subsequences — LC 673"
}
---
### 18.30 Number of Longest Increasing Subsequences — LC 673


### Maintain two arrays:

- len[i]: length of LIS ending at i.
- count[i]: number of such LIS.

```java
Arrays.fill(len, 1);
Arrays.fill(count, 1);

for (int i = 0; i < nums.length; i++) {

    for (int j = 0; j < i; j++) {

        if (nums[j] >= nums[i]) continue;

        if (len[j] + 1 > len[i]) {

            len[i] = len[j] + 1;

            count[i] = count[j];

        } else if (len[j] + 1 == len[i]) {

            count[i] += count[j];
        }
    }
}
```

Find the largest length, then sum count[i] only for positions having that length.

Time: O(n²). Space: O(n).
