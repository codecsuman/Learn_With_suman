---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-majority-element-ii-lc-229-5db732f580",
  "slug": "majority-element-ii-lc-229",
  "title": "Majority Element II — LC 229",
  "order": 15,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "Medium",
  "leetcode": 229,
  "difficulty": "medium",
  "sourceStartLine": 5503,
  "sourceEndLine": 5554,
  "sourceHeading": "Majority Element II — LC 229"
}
---
### 2.15 Majority Element II — LC 229

Find all elements appearing more than n/3 times. There can be at most two.

Technique: Extended Boyer-Moore voting algorithm.

```java
public List<Integer> majorityElement(int[] nums) {

    int a = 0, b = 1;
    int c1 = 0, c2 = 0;

    for (int num : nums) {

        if (num == a) c1++;

        else if (num == b) c2++;

        else if (c1 == 0) {
            a = num;
            c1 = 1;
        }

        else if (c2 == 0) {
            b = num;
            c2 = 1;
        }

        else {
            c1--;
            c2--;
        }
    }

    c1 = 0;
    c2 = 0;

    for (int num : nums) {

        if (num == a) c1++;

        else if (num == b) c2++;
    }

    List<Integer> result = new ArrayList<>();

    if (c1 > nums.length / 3) result.add(a);

    if (c2 > nums.length / 3) result.add(b);

    return result;
}
```

The second traversal verifies the candidates because voting only identifies possible answers.

Time: O(n). Space: O(1).
