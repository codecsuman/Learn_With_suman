---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-greedy-algorithms-lemonade-change-lc-860-4874fc9095",
  "slug": "lemonade-change-lc-860",
  "title": "Lemonade Change — LC 860",
  "order": 2,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 860,
  "sourceStartLine": 13807,
  "sourceEndLine": 13844,
  "sourceHeading": "Lemonade Change — LC 860"
}
---
### 16.2 Lemonade Change — LC 860

Track available five-dollar and ten-dollar bills.

```java
public boolean lemonadeChange(int[] bills) {

    int five = 0;
    int ten = 0;

    for (int bill : bills) {

        if (bill == 5) five++;

        else if (bill == 10) {

            if (five == 0) return false;

            five--;
            ten++;

        } else {

            if (ten > 0 && five > 0) {

                ten--;
                five--;

            } else if (five >= 3) {

                five -= 3;

            } else return false;
        }
    }

    return true;
}
```

Prefer giving a 10 and a 5 when making change for 20, preserving smaller bills.

Time: O(n). Space: O(1).
