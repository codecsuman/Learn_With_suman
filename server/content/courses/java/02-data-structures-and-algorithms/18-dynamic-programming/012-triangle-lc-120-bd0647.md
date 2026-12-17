---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-dynamic-programming-triangle-lc-120-bd06470f06",
  "slug": "triangle-lc-120",
  "title": "Triangle — LC 120",
  "order": 12,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "2D and Grid DP",
  "leetcode": 120,
  "sourceStartLine": 15211,
  "sourceEndLine": 15230,
  "sourceHeading": "Triangle — LC 120"
}
---
### 18.11 Triangle — LC 120

Work from the bottom row upwards.

```java
public int minimumTotal(List<List<Integer>> triangle) {

    int n = triangle.size();

    int[] dp = new int[n+1];

    for (int i = n - 1; i >= 0; i--) {

        for (int j = 0; j <= i; j++) {

            dp[j] = triangle.get(i).get(j)
                  + Math.min(dp[j], dp[j+1]);
        }
    }

    return dp[0];
}
```

Time: O(n²). Space: O(n).
