---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-search-allocate-minimum-pages-4e767871cc",
  "slug": "allocate-minimum-pages",
  "title": "Allocate Minimum Pages",
  "order": 13,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 7637,
  "sourceEndLine": 7694,
  "sourceHeading": "Allocate Minimum Pages"
}
---
### 5.13 Allocate Minimum Pages

Allocate books to students in contiguous groups, minimizing the maximum number of pages assigned to a student.


### Search bounds:

- Largest single book.
- Total number of pages.

```java
static long allocatePages(int[] pages, int students) {

    if (students <= 0 || students > pages.length) {

        return -1;
    }

    long l = 0;
    long r = 0;

    for (int p : pages) {

        l = Math.max(l, p);
        r += p;
    }

    while (l < r) {

        long m = l + (r - l) / 2;

        int required = 1;
        long current = 0;

        for (int p : pages) {

            if (current + p > m) {

                required++;
                current = 0;
            }

            current += p;
        }

        if (required <= students) {

            r = m;

        } else {

            l = m + 1;
        }
    }

    return l;
}
```


### For [12,34,67,90] and 2 students:

Student 1: [12,34,67] → 113 pages
Student 2: [90] → 90 pages
Answer: 113.

Time: O(n log S). Space: O(1).
