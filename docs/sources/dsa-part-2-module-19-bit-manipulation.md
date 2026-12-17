# MODULE 19 — Bit Manipulation

## 19.1 Bitwise Operators

Consider:

```java
int a = 5; // 0101
int b = 3; // 0011
```

| Operator | Expression | Result |
|---|---|---:|
| AND | `a & b` | 1 |
| OR | `a \| b` | 7 |
| XOR | `a ^ b` | 6 |
| NOT | `~a` | -6 |
| Left shift | `a << 1` | 10 |
| Signed right shift | `a >> 1` | 2 |
| Unsigned right shift | `a >>> 1` | 2 |

Java `int` uses 32-bit signed two's-complement representation.

---

## 19.2 Important Bit Operations

Using zero-based bit positions:

### Check a bit

```java
boolean isSet = (n & (1 << i)) != 0;
```

### Set a bit

```java
n = n | (1 << i);
```

### Clear a bit

```java
n = n & ~(1 << i);
```

### Toggle a bit

```java
n = n ^ (1 << i);
```

### Remove the lowest set bit

```java
n = n & (n - 1);
```

### Extract the lowest set bit

```java
int lowest = n & -n;
```

---

## 19.3 Power of Two — LC 231

```java
public boolean isPowerOfTwo(int n) {

    return n > 0 && (n & (n - 1)) == 0;
}
```

A positive power of two contains exactly one set bit.

---

## 19.4 Number of 1 Bits — LC 191

Brian Kernighan's algorithm:

```java
public int hammingWeight(int n) {

    int count = 0;

    while (n != 0) {

        n = n & (n - 1);

        count++;
    }

    return count;
}
```

The loop runs once per set bit.

---

## 19.5 Single Number — LC 136

### XOR properties

```text
a ^ a = 0
a ^ 0 = a
a ^ b = b ^ a
```

```java
public int singleNumber(int[] nums) {

    int result = 0;

    for (int num : nums) {

        result ^= num;
    }

    return result;
}
```

Time O(n), space O(1).

---

## 19.6 Generate Subsets Using Bitmasking

```java
static List<List<Integer>> subsets(int[] nums) {

    int n = nums.length;

    List<List<Integer>> result = new ArrayList<>();

    for (int mask = 0; mask < (1 << n); mask++) {

        List<Integer> current = new ArrayList<>();

        for (int i = 0; i < n; i++) {

            if ((mask & (1 << i)) != 0) {

                current.add(nums[i]);
            }
        }

        result.add(current);
    }

    return result;
}
```

This `int` implementation requires `n < 31` and is practical only for small inputs.

Time O(n × 2ⁿ).

### Remaining problems

| Problem | Approach |
|---|---|
| LC 338 — Counting Bits | `dp[i] = dp[i >> 1] + (i & 1)` |
| LC 137 — Single Number II | Count each bit modulo three |
| LC 260 — Single Number III | Separate elements using a differing set bit |
| LC 190 — Reverse Bits | Process all 32 bits using unsigned shifts |
| LC 371 — Sum of Two Integers | XOR for partial sum and AND for carry |
