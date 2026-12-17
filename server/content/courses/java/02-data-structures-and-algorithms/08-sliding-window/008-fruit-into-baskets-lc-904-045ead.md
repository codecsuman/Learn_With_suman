---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-sliding-window-fruit-into-baskets-lc-904-045ead30d5",
  "slug": "fruit-into-baskets-lc-904",
  "title": "Fruit Into Baskets — LC 904",
  "order": 8,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 904,
  "sourceStartLine": 9237,
  "sourceEndLine": 9277,
  "sourceHeading": "Fruit Into Baskets — LC 904"
}
---
### 8.8 Fruit Into Baskets — LC 904

Equivalent to finding the longest subarray containing at most two distinct values.

```java
public int totalFruit(int[] fruits) {

    Map<Integer, Integer> map = new HashMap<>();

    int left = 0;
    int max = 0;

    for (int right = 0; right < fruits.length; right++) {

        int fruit = fruits[right];

        map.put(fruit, map.getOrDefault(fruit, 0) + 1);

        while (map.size() > 2) {

            int first = fruits[left++];

            map.put(first, map.get(first) - 1);

            if (map.get(first) == 0) {

                map.remove(first);
            }
        }

        max = Math.max(max, right - left + 1);
    }

    return max;
}
```

Input: [1,2,3,2,2].

Longest window: [2,3,2,2].

Answer: 4.

A zero-frequency key must be removed so that map.size() correctly represents the number of distinct fruits.

Time: O(n) average. Space: O(1) for at most three temporarily stored distinct values.
