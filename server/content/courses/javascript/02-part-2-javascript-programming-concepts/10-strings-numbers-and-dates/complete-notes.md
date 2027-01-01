---
{
  "schemaVersion": 1,
  "id": "javascript-part-2-programming-concepts-strings-numbers-and-dates-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 10: Strings, Numbers and Dates — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "JavaScript",
    "Part 2",
    "Chapter 10"
  ],
  "role": "lesson",
  "topicGroup": "Chapter 10: Strings, Numbers and Dates",
  "difficulty": "beginner",
  "estimatedMinutes": 30
}
---
# Chapter 10: Strings, Numbers and Dates

## 10.1 String Methods

A string is an immutable sequence of UTF-16 code units used to represent text.

```javascript
const text = "JavaScript";
```

### Important string methods

| Method                   | Purpose                    | Example result     |
| ------------------------ | -------------------------- | ------------------ |
| `length`                 | String length property     | 10                 |
| `charAt(0)`              | Character at index         | J                  |
| `at(-1)`                 | Last code unit             | t                  |
| `toUpperCase()`          | Uppercase                  | JAVASCRIPT         |
| `toLowerCase()`          | Lowercase                  | javascript         |
| `includes("Script")`     | Contains substring         | true               |
| `startsWith("Java")`     | Checks beginning           | true               |
| `endsWith("Script")`     | Checks ending              | true               |
| `indexOf("Script")`      | First matching index       | 4                  |
| `slice(0, 4)`            | Extract portion            | Java               |
| `substring(0, 4)`        | Extract portion            | Java               |
| `replace("Java","Type")` | Replace first string match | TypeScript         |
| `split("a")`             | Split into array           | ["J","v","Script"] |

### trim(), trimStart() and trimEnd()

```javascript
const username = "   Suman   ";

console.log(username.trim());
```

Output:

```plaintext
Suman
```

Used for cleaning form inputs.

### replace() and replaceAll()

```javascript
const text = "Java Java Java";

console.log(text.replace("Java", "JS"));

console.log(text.replaceAll("Java", "JS"));
```

Output:

```plaintext
JS Java Java
JS JS JS
```

### split()

```javascript
const skills = "HTML,CSS,JavaScript,React";

const result = skills.split(",");

console.log(result);
```

Output:

```plaintext
["HTML", "CSS", "JavaScript", "React"]
```

### join()

`join()` is an array method commonly used in string manipulation.

```javascript
const words = ["Learn", "JavaScript"];

console.log(words.join(" "));
```

Output:

```plaintext
Learn JavaScript
```

### padStart() and padEnd()

```javascript
const number = "5";

console.log(number.padStart(3, "0"));
console.log(number.padEnd(3, "0"));
```

Output:

```plaintext
005
500
```

Useful for formatting invoice numbers, identifiers and time values.

### repeat()

```javascript
console.log("JavaScript ".repeat(3));
```

Output:

```plaintext
JavaScript JavaScript JavaScript
```

### String methods example

Input: `"  Hello JavaScript  "`

| length                  | 20                                 |
| ----------------------- | ---------------------------------- |
| trim()                  | "Hello JavaScript"                 |
| toUpperCase()           | "  HELLO JAVASCRIPT  "             |
| toLowerCase()           | "  hello javascript  "             |
| slice(0, 5)             | "  Hel"                            |
| includes("Java")        | true                               |
| indexOf("Java")         | 8                                  |
| replace("Java", "Type") | "  Hello TypeScript  "             |
| split(" ")              | ["","","Hello","JavaScript","",""] |

## 10.2 Template Literals

Template literals use backticks and support interpolation, multiline text and expressions.

```javascript
const name = "Suman";
const course = "JavaScript";

const message = `${name} is learning ${course}`;

console.log(message);
```

Output:

```plaintext
Suman is learning JavaScript
```

### Dynamic API endpoint

```javascript
const userId = 101;

const endpoint = `/api/users/${userId}`;
```

### Dynamic HTML

```jsx
const product = {
    name: "Laptop",
    price: 50000
};

const html = `
    <div>
        <h2>${product.name}</h2>
        <p>₹${product.price}</p>
    </div>
`;
```

Avoid inserting untrusted interpolated values into `innerHTML`, as this can introduce cross-site scripting vulnerabilities.

### Tagged template literals

```javascript
function tag(strings, ...values) {
    console.log(strings);
    console.log(values);
}

const name = "Suman";

tag`Hello ${name}!`;
```

The tag function receives the literal string segments and interpolated values separately.

Tagged templates are used by some CSS-in-JS libraries and other specialized tools.

## 10.3 String Manipulation

### Capitalizing a word

```javascript
function capitalize(text) {
    if (!text) return "";

    return text.charAt(0).toUpperCase()
        + text.slice(1).toLowerCase();
}

console.log(capitalize("javascript"));
```

Output:

```plaintext
Javascript
```

### Generating a URL slug

```javascript
function createSlug(title) {
    return title
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-")
        .replace(/^-|-$/g, "");
}

console.log(
    createSlug("Learn JavaScript Development")
);
```

Output:

```plaintext
learn-javascript-development
```

This simple example is intended for English or ASCII titles.

### Truncating text

```javascript
function truncate(text, maxLength = 30) {
    if (text.length <= maxLength) {
        return text;
    }

    return text.slice(0, maxLength) + "...";
}

console.log(truncate("Learn JavaScript Development", 16));
```

Output:

```plaintext
Learn JavaScript...
```

### Case-insensitive searching

```javascript
function search(items, query) {
    return items.filter(item =>
        item.toLowerCase().includes(
            query.trim().toLowerCase()
        )
    );
}
```

### Masking sensitive display values

```javascript
function maskNumber(number) {
    return number.slice(-4).padStart(number.length, "*");
}

console.log(maskNumber("1234567890"));
```

Output:

```plaintext
******7890
```

Masking changes the displayed value; it is not encryption.

## 10.4 Number Conversion

JavaScript provides several ways to convert values into numbers.

```javascript
console.log(Number("100"));      // 100
console.log(parseInt("100px"));   // 100
console.log(parseFloat("10.5"));  // 10.5
console.log(+"50");               // 50
```

### Number vs parseInt vs parseFloat

| Input     | Number() | parseInt() | parseFloat() |
| --------- | -------- | ---------- | ------------ |
| `"100"`   | 100      | 100        | 100          |
| `"10.5"`  | 10.5     | 10         | 10.5         |
| `"100px"` | NaN      | 100        | 100          |
| `""`      | 0        | NaN        | NaN          |
| `"abc"`   | NaN      | NaN        | NaN          |

### Number checking methods

```javascript
console.log(Number.isInteger(10));    // true
console.log(Number.isInteger(10.5));  // false
console.log(Number.isNaN(NaN));       // true
console.log(Number.isFinite(100));    // true
console.log(Number.isFinite(Infinity)); // false
```

### toFixed()

Formats a number with a specified number of decimal places and returns a string.

```javascript
const price = 123.4567;

console.log(price.toFixed(2));
```

Output:

```plaintext
123.46
```

### toPrecision()

Formats a number using a specified number of significant digits.

```javascript
const number = 123.456;

console.log(number.toPrecision(4));
```

Output:

```plaintext
123.5
```

### Practical example: Numeric input validation

```javascript
function parsePrice(input) {
    if (typeof input !== "string" || input.trim() === "") {
        return null;
    }

    const price = Number(input);

    if (!Number.isFinite(price) || price < 0) {
        return null;
    }

    return price;
}
```

## 10.5 Math Object

The built-in `Math` object provides mathematical constants and functions.

| Method         | Example           | Result |
| -------------- | ----------------- | ------ |
| `Math.round()` | `Math.round(4.6)` | 5      |
| `Math.floor()` | `Math.floor(4.9)` | 4      |
| `Math.ceil()`  | `Math.ceil(4.1)`  | 5      |
| `Math.trunc()` | `Math.trunc(4.9)` | 4      |
| `Math.abs()`   | `Math.abs(-10)`   | 10     |
| `Math.max()`   | `Math.max(10,20)` | 20     |
| `Math.min()`   | `Math.min(10,20)` | 10     |
| `Math.pow()`   | `Math.pow(2,3)`   | 8      |
| `Math.sqrt()`  | `Math.sqrt(64)`   | 8      |
| `Math.cbrt()`  | `Math.cbrt(27)`   | 3      |

### Rounding 4.6

| Method | Result |
| --- | --- |
| round() | 5 |
| floor() | 4 |
| ceil() | 5 |
| trunc() | 4 |

### Math.random()

Returns a pseudorandom number from 0 inclusive to 1 exclusive.

```javascript
console.log(Math.random());
```

### Random integer between 1 and 10

```javascript
const random = Math.floor(Math.random() * 10) + 1;
```

### Random integer within a range

```javascript
function randomInteger(min, max) {
    return Math.floor(
        Math.random() * (max - min + 1)
    ) + min;
}

console.log(randomInteger(1, 100));
```

Do not use `Math.random()` to generate passwords, authentication tokens or security-sensitive identifiers. Use cryptographically secure APIs instead.

### Maximum and minimum array values

```javascript
const prices = [500, 1000, 2000, 1500];

console.log(Math.max(...prices));
console.log(Math.min(...prices));
```

Output:

```plaintext
2000
500
```

## 10.6 Date Object

The JavaScript `Date` object represents a point in time using milliseconds relative to the Unix epoch.

### Creating dates

```javascript
const now = new Date();

const specific = new Date("2026-12-25T00:00:00Z");

const custom = new Date(2026, 11, 25);

const timestampDate = new Date(0);
```

In the numeric constructor, months are zero-indexed. January is 0 and December is 11.

### Important Date methods

```javascript
const date = new Date(2026, 11, 25, 10, 30, 45);
```

| Method          | Result |
| --------------- | ------ |
| `getFullYear()` | 2026   |
| `getMonth()`    | 11     |
| `getDate()`     | 25     |
| `getDay()`      | 5      |
| `getHours()`    | 10     |
| `getMinutes()`  | 30     |
| `getSeconds()`  | 45     |

`getDay()` returns the weekday number, where Sunday is 0.

### Updating dates

```javascript
const date = new Date(2026, 0, 1);

date.setDate(15);

date.setFullYear(2027);
```

Date setter methods mutate the existing Date object.

### Local time vs UTC

```javascript
const date = new Date();

console.log(date.getHours());
console.log(date.getUTCHours());
```

The first uses the runtime's local timezone. The second uses Coordinated Universal Time.

## 10.7 Date Formatting

### toLocaleDateString()

```javascript
const date = new Date(2026, 11, 25);

console.log(date.toLocaleDateString("en-IN"));
```

Typical output:

```plaintext
25/12/2026
```

### Custom date formatting

```javascript
const formatted = date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric"
});

console.log(formatted);
```

Typical output:

```plaintext
25 December 2026
```

### ISO formatting

```javascript
const date = new Date("2026-12-25T10:30:00Z");

console.log(date.toISOString());
```

Output:

```plaintext
2026-12-25T10:30:00.000Z
```

ISO timestamps are commonly used in REST APIs and database serialization.

## 10.8 Timestamps

A JavaScript timestamp is the number of milliseconds elapsed since January 1, 1970, 00:00:00 UTC.

```javascript
const timestamp = Date.now();

console.log(timestamp);
```

### Converting a date into a timestamp

```javascript
const date = new Date("2026-01-01T00:00:00Z");

console.log(date.getTime());
```

Output:

```plaintext
1767225600000
```

### Converting a timestamp into a date

```javascript
const date = new Date(1767225600000);

console.log(date.toISOString());
```

Output:

```plaintext
2026-01-01T00:00:00.000Z
```

### Seconds vs milliseconds

```javascript
const seconds = Math.floor(Date.now() / 1000);

const milliseconds = Date.now();
```

Some APIs use Unix timestamps in seconds, while JavaScript Date uses milliseconds.

## 10.9 Date Calculations

### Difference between two dates

```javascript
const start = new Date("2026-01-01");
const end = new Date("2026-01-10");

const difference = end - start;

const days = difference / (1000 * 60 * 60 * 24);

console.log(days);
```

Output:

```plaintext
9
```

### Date difference example (UTC dates)

| Start | End | Days | Hours | Milliseconds |
| --- | --- | --- | --- | --- |
| 2026-01-01 | 2026-01-10 | 9 | 216 | 777600000 |

### Adding days

```javascript
function addDays(date, days) {
    const result = new Date(date);

    result.setDate(result.getDate() + days);

    return result;
}
```

This adds local calendar days. Across daylight-saving transitions, a local calendar day may not equal exactly 24 elapsed hours.

### Checking expiration

```javascript
const expiry = new Date("2027-12-31T23:59:59Z");

const isExpired = Date.now() > expiry.getTime();

console.log(isExpired);
```

Useful for job deadlines, subscriptions, coupons and session expiration.

### Calculating age

```javascript
function calculateAge(birthDate) {
    const birth = new Date(birthDate);
    const today = new Date();

    let age = today.getFullYear() - birth.getFullYear();

    const monthDifference =
        today.getMonth() - birth.getMonth();

    if (
        monthDifference < 0 ||
        (
            monthDifference === 0 &&
            today.getDate() < birth.getDate()
        )
    ) {
        age--;
    }

    return age;
}
```

For production applications, validate the input and define the relevant calendar and timezone.

## 10.10 Internationalization with Intl

The `Intl` namespace provides locale-sensitive formatting and comparison.

It is particularly useful for applications serving users from different countries.

### Intl.NumberFormat

```javascript
const price = 123456.78;

const formatted = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR"
}).format(price);

console.log(formatted);
```

Output:

```plaintext
₹1,23,456.78
```

### International formatting examples

| Country | Locale | Formatted value |
| --- | --- | --- |
| India | en-IN | ₹1,23,456.78 |
| United States | en-US | $123,456.78 |
| United Kingdom | en-GB | £123,456.78 |
| Germany | de-DE | 123.456,78 € |
| Japan | ja-JP | ￥123,457 |

This demonstrates number and currency formatting, not exchange-rate conversion.

### Intl.DateTimeFormat

```javascript
const date = new Date("2026-12-25T10:30:00Z");

const formatted = new Intl.DateTimeFormat("en-IN", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: "Asia/Kolkata"
}).format(date);

console.log(formatted);
```

Typical output:

```plaintext
Friday, 25 December 2026 at 4:00 pm
```

### Intl.RelativeTimeFormat

```javascript
const formatter = new Intl.RelativeTimeFormat("en", {
    numeric: "auto"
});

console.log(formatter.format(-1, "day"));
console.log(formatter.format(-5, "minute"));
console.log(formatter.format(1, "day"));
```

Output:

```plaintext
yesterday
5 minutes ago
tomorrow
```

Useful for social media posts, chat messages and notifications.

### Intl.Collator

Provides locale-sensitive string comparison.

```javascript
const names = ["Suman", "amit", "Rahul"];

const collator = new Intl.Collator("en", {
    sensitivity: "base"
});

names.sort(collator.compare);

console.log(names);
```

Output:

```plaintext
["amit", "Rahul", "Suman"]
```

### Important Intl APIs

| API                       | Purpose                         |
| ------------------------- | ------------------------------- |
| `Intl.NumberFormat`       | Numbers and currencies          |
| `Intl.DateTimeFormat`     | Dates and times                 |
| `Intl.RelativeTimeFormat` | Relative time                   |
| `Intl.Collator`           | Locale-sensitive sorting        |
| `Intl.ListFormat`         | Formatting lists                |
| `Intl.PluralRules`        | Language-specific pluralization |
| `Intl.Segmenter`          | Text segmentation               |
| `Intl.DisplayNames`       | Localized display names         |
