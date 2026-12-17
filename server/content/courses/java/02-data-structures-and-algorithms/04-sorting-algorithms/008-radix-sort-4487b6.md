---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-sorting-algorithms-radix-sort-4487b69ad0",
  "slug": "radix-sort",
  "title": "Radix sort",
  "order": 8,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 6925,
  "sourceEndLine": 6970,
  "sourceHeading": "Radix Sort"
}
---
### 4.8 Radix Sort

Radix sort processes digits one position at a time using a stable sorting operation.


### For nonnegative decimal integers:


```java
static void radixSort(int[] arr) {

    if (arr.length == 0) return;

    int max = Arrays.stream(arr).max().getAsInt();

    for (long exp = 1; max / exp > 0; exp *= 10) {

        int[] count = new int[10];

        int[] out = new int[arr.length];

        for (int num : arr) {

            int digit = (int) (num / exp % 10);

            count[digit]++;
        }

        for (int i = 1; i < 10; i++) {

            count[i] += count[i - 1];
        }

        for (int i = arr.length - 1; i >= 0; i--) {

            int digit = (int) (arr[i] / exp % 10);

            out[--count[digit]] = arr[i];
        }

        System.arraycopy(out, 0, arr, 0, arr.length);
    }
}
```


### Example:

Input:         [170,45,75,90,802,24,2,66]
Ones sorted:   [170,90,802,2,24,45,75,66]
Tens sorted:   [802,2,24,45,66,170,75,90]
Hundreds sort: [2,24,45,66,75,90,170,802]
Time: O(d × (n+b)), where d is digit count and b is base.

Space: O(n+b).
