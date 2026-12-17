---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-mathematics-and-num-pascal-s-triangle-lc-118-c48091f36f",
  "slug": "pascal-s-triangle-lc-118",
  "title": "Pascal's Triangle — LC 118",
  "order": 7,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 118,
  "sourceStartLine": 16396,
  "sourceEndLine": 16420,
  "sourceHeading": "Pascal's Triangle — LC 118"
}
---
### 20.7 Pascal&#x27;s Triangle — LC 118


```java
public List<List<Integer>> generate(int numRows) {

    List<List<Integer>> ans = new ArrayList<>();

    for (int i = 0; i < numRows; i++) {

        List<Integer> row = new ArrayList<>();

        for (int j = 0; j <= i; j++) {

            if (j == 0 || j == i) row.add(1);

            else row.add(
                ans.get(i-1).get(j-1)
                + ans.get(i-1).get(j)
            );
        }

        ans.add(row);
    }

    return ans;
}
```

Time: O(n²). Output space: O(n²).
