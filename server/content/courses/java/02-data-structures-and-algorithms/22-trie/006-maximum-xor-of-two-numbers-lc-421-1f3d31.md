---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-trie-maximum-xor-of-two-numbers-lc-421-1f3d31e498",
  "slug": "maximum-xor-of-two-numbers-lc-421",
  "title": "Maximum XOR of Two Numbers — LC 421",
  "order": 6,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 421,
  "sourceStartLine": 16948,
  "sourceEndLine": 16993,
  "sourceHeading": "Maximum XOR of Two Numbers — LC 421"
}
---
### 22.6 Maximum XOR of Two Numbers — LC 421

Use a binary trie, storing individual bits from most significant to least significant.

```java
class BitNode {

    BitNode[] next = new BitNode[2];
}

void insert(BitNode root, int x) {

    for (int i = 30; i >= 0; i--) {

        int bit = (x >>> i) & 1;

        if (root.next[bit] == null)

            root.next[bit] = new BitNode();

        root = root.next[bit];
    }
}

int bestXor(BitNode root, int x) {

    int ans = 0;

    for (int i = 30; i >= 0; i--) {

        int bit = (x >>> i) & 1;

        if (root.next[bit ^ 1] != null) {

            ans |= 1 << i;

            root = root.next[bit ^ 1];

        } else {

            root = root.next[bit];
        }
    }

    return ans;
}
```

Insert all nonnegative numbers, then query every number and retain the maximum result.

Time: O(31n). Space: O(31n) upper bound.
