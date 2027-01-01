---
{
  "schemaVersion": 1,
  "id": "javascript-part-4-browser-development-forms-and-validation-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 16: Forms and Validation — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "JavaScript",
    "Part 4",
    "Chapter 16"
  ],
  "role": "lesson",
  "topicGroup": "Chapter 16: Forms and Validation",
  "difficulty": "intermediate",
  "estimatedMinutes": 30
}
---
# Chapter 16: Forms and Validation

Forms allow users to enter and submit information. JavaScript is used to collect, validate, process and send this information to a backend server.

Forms are essential for login, registration, job applications, checkout pages, profile settings and administrative dashboards.

## 16.1 Accessing Form Elements

```html
<form id="registerForm">
    <input type="text" id="username" name="username">
    <input type="email" id="email" name="email">
    <input type="password" id="password" name="password">

    <button type="submit">Register</button>
</form>
```

JavaScript:

```javascript
const form = document.querySelector("#registerForm");

const username = document.querySelector("#username");

const email = document.querySelector("#email");

const password = document.querySelector("#password");
```

You can also access fields through the form's `elements` collection.

```javascript
const email = form.elements.namedItem("email");
```

## 16.2 Reading Input Values

The `value` property retrieves the current value of an input element.

```javascript
const username = document.querySelector("#username").value;

console.log(username);
```

### Reading different input types

```javascript
const name = document.querySelector("#name").value;

const age = document.querySelector("#age").valueAsNumber;

const accepted = document.querySelector("#terms").checked;

const country = document.querySelector("#country").value;

const gender = document.querySelector(
    'input[name="gender"]:checked'
)?.value;
```

| Input type | Property               |
| ---------- | ---------------------- |
| Text       | value                  |
| Email      | value                  |
| Password   | value                  |
| Number     | value or valueAsNumber |
| Checkbox   | checked                |
| Radio      | checked and value      |
| Select     | value                  |
| File       | files                  |
| Date       | value                  |
| Textarea   | value                  |

## 16.3 Form Submission Handling

```javascript
const form = document.querySelector("#registerForm");

form.addEventListener("submit", event => {
    event.preventDefault();

    const username = form.elements.username.value.trim();
    const email = form.elements.email.value.trim();
    const password = form.elements.password.value;

    const user = {
        username,
        email,
        password
    };

    // Validate and submit user data to the backend.
});
```

Avoid logging passwords or other sensitive credentials.

### Form submission lifecycle

**User enters information**

Name, email and password

**Submit event**

JavaScript handles the form

**Client-side validation**

Check input values

Is the input valid?

Display errors

Send API request

Backend validation is still required before processing or storing submitted data.

## 16.4 What is Form Validation?

Form validation is the process of checking whether user-provided information satisfies application requirements.

### Types of validation

| Client-side validation   | Server-side validation         |
| ------------------------ | ------------------------------ |
| Runs in the browser      | Runs on the backend            |
| Immediate feedback       | Authoritative validation       |
| Improves user experience | Protects application integrity |
| Can be bypassed          | Must enforce business rules    |
| JavaScript and HTML      | Node.js, Express, etc.         |

Both types should be implemented in professional applications.

## 16.5 Required Field Validation

### HTML validation

```html
<input type="text" name="username" required>
```

### JavaScript validation

```javascript
function validateUsername(username) {
    if (username.trim() === "") {
        return "Username is required";
    }

    if (username.trim().length < 3) {
        return "Username must contain at least 3 characters";
    }

    return "";
}

console.log(validateUsername(""));
console.log(validateUsername("AB"));
```

Output:

```plaintext
Username is required
Username must contain at least 3 characters
```

### Native validation methods

```javascript
const input = document.querySelector("#email");

console.log(input.checkValidity());

input.reportValidity();
```

| Method or property    | Purpose                                       |
| --------------------- | --------------------------------------------- |
| `checkValidity()`     | Check validation constraints                  |
| `reportValidity()`    | Check and display browser validation feedback |
| `setCustomValidity()` | Set a custom validation error                 |
| `validity`            | Access validation state                       |
| `validationMessage`   | Read the current validation message           |

## 16.6 Email Validation

### Using HTML

```html
<input type="email" name="email" required>
```

### Using JavaScript

```javascript
function validateEmail(email) {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return pattern.test(email);
}

console.log(validateEmail("user@gmail.com"));
console.log(validateEmail("usergmail.com"));
```

Output:

```plaintext
true
false
```

This checks a basic email format. It does not verify whether an email address exists or belongs to the user.

## 16.7 Password Validation

```javascript
function validatePassword(password) {
    if (password.length < 8) {
        return "Minimum 8 characters required";
    }

    if (!/[A-Z]/.test(password)) {
        return "Include an uppercase letter";
    }

    if (!/[a-z]/.test(password)) {
        return "Include a lowercase letter";
    }

    if (!/[0-9]/.test(password)) {
        return "Include a number";
    }

    if (!/[^A-Za-z0-9\s]/.test(password)) {
        return "Include a special character";
    }

    return "";
}
```

This demonstrates validation logic using an example application policy. Production authentication should prioritize sufficient password length, breached-password checks, secure password hashing and appropriate rate limiting.

### Static example: password validation

Enter a sample password (not your real password)

0 of 5 example requirements satisfied

At least 8 characters

Uppercase letter

Lowercase letter

Number

Special character

Passing all five rules does not guarantee that a password is secure.

## 16.8 Regular Expressions (Regex)

A regular expression is a pattern used to search, match, extract or replace text.

### Syntax

```javascript
const pattern = /expression/flags;
```

Example:

```javascript
const pattern = /javascript/i;

console.log(pattern.test("JavaScript"));
```

Output:

```plaintext
true
```

### Important regex symbols

| Symbol   | Meaning                                          |
| -------- | ------------------------------------------------ |
| `^`      | Start of input                                   |
| `$`      | End of input                                     |
| `.`      | Any character except line terminators by default |
| `\d`     | Digit                                            |
| `\D`     | Non-digit                                        |
| `\w`     | Word character                                   |
| `\s`     | Whitespace                                       |
| `+`      | One or more                                      |
| `*`      | Zero or more                                     |
| `?`      | Zero or one                                      |
| `{n}`    | Exactly n repetitions                            |
| `{n,m}`  | Between n and m repetitions                      |
| `[A-Z]`  | Uppercase English letters                        |
| `[a-z]`  | Lowercase English letters                        |
| `[0-9]`  | Digits                                           |
| `[^abc]` | Characters other than a, b or c                  |

### Regex flags

| Flag | Purpose                      |
| ---- | ---------------------------- |
| g    | Global matching              |
| i    | Case-insensitive matching    |
| m    | Multiline matching           |
| s    | Dot matches line terminators |
| u    | Unicode-aware matching       |
| y    | Sticky matching              |

### Example 1: Validate a 10-digit number

```javascript
const pattern = /^\d{10}$/;

console.log(pattern.test("9876543210"));
console.log(pattern.test("12345"));
```

Output:

```plaintext
true
false
```

### Example 2: Validate username

```javascript
const pattern = /^[a-zA-Z0-9_]{3,20}$/;

console.log(pattern.test("suman_dev"));
console.log(pattern.test("a@b"));
```

Output:

```plaintext
true
false
```

### Example 3: Extract numbers

```javascript
const text = "Product 101 costs 500 rupees";

console.log(text.match(/\d+/g));
```

Output:

```plaintext
["101", "500"]
```

### Example 4: Replace whitespace

```javascript
const text = "Learn JavaScript Development";

console.log(text.replace(/\s+/g, "-"));
```

Output:

```plaintext
Learn-JavaScript-Development
```

### Important regex methods

| Method       | Purpose                        |
| ------------ | ------------------------------ |
| `test()`     | Returns true or false          |
| `exec()`     | Returns match information      |
| `match()`    | Finds matching text            |
| `matchAll()` | Returns an iterator of matches |
| `replace()`  | Replaces matching text         |
| `search()`   | Returns match position         |
| `split()`    | Splits using a pattern         |

### Static example: regex playground

Regular expression

Flags

Nonegigi

Test string

**Match found**

Result: ["9876543210"]

Try an example pattern

PhoneEmailUsernameExtract numbers

## 16.9 Custom Error Messages

```html
<input type="email" id="email">

<p id="emailError" aria-live="polite"></p>
```

```javascript
const email = document.querySelector("#email");
const error = document.querySelector("#emailError");

function validate() {
    if (email.value.trim() === "") {
        error.textContent = "Email is required";
        email.setAttribute("aria-invalid", "true");

        return false;
    }

    if (!email.validity.valid) {
        error.textContent = "Enter a valid email";
        email.setAttribute("aria-invalid", "true");

        return false;
    }

    error.textContent = "";
    email.removeAttribute("aria-invalid");

    return true;
}
```

Use meaningful error messages, associate errors with their input fields and avoid relying exclusively on red or green colors.

## 16.10 Real-Time Validation

Real-time validation checks user input while the user is typing or after leaving a field.

```javascript
email.addEventListener("input", validate);
```

### Static example: registration form

# Create an account

Client-side validation demonstration. Use sample information only.Full name

Email address

Sample password

Confirm password

I accept the example terms and conditions.

Register

## 16.11 FormData API

The `FormData` API provides a convenient way to collect and send form fields, including files.

```html
<form id="profileForm">
    <input name="name" type="text">
    <input name="email" type="email">
    <input name="photo" type="file">

    <button type="submit">Save Profile</button>
</form>
```

```javascript
const form = document.querySelector("#profileForm");

form.addEventListener("submit", event => {
    event.preventDefault();

    const formData = new FormData(form);

    console.log(formData.get("name"));
    console.log(formData.get("email"));
});
```

### FormData methods

| Method      | Purpose                         |
| ----------- | ------------------------------- |
| `append()`  | Add a value                     |
| `set()`     | Set or replace values for a key |
| `get()`     | Retrieve first value            |
| `getAll()`  | Retrieve all values for a key   |
| `has()`     | Check whether key exists        |
| `delete()`  | Remove values for a key         |
| `entries()` | Iterate key-value pairs         |

### Creating FormData manually

```javascript
const formData = new FormData();

formData.append("name", "Suman");
formData.append("role", "developer");
```

### Converting FormData into an object

```javascript
const formData = new FormData(form);

const data = Object.fromEntries(formData);

console.log(data);
```

Repeated field names require special handling with `getAll()` because `Object.fromEntries()` retains only the last value for each key.

### Sending FormData to a backend

```javascript
async function submitProfile(form) {
    const formData = new FormData(form);

    const response = await fetch("/api/profile", {
        method: "POST",
        body: formData
    });

    if (!response.ok) {
        throw new Error("Profile update failed");
    }

    return response.json();
}
```

Do not manually set the multipart `Content-Type` header when sending FormData with Fetch. The browser adds the required boundary automatically.

This is particularly useful for profile pictures, resumes, product images and document uploads.

## 16.12 Dynamic Form Fields

Dynamic form fields allow users to add or remove inputs based on their requirements.

### Example: Adding skills

```html
<div id="skills"></div>

<button type="button" id="addSkill">
    Add Skill
</button>
```

```javascript
const container = document.querySelector("#skills");

function addSkill() {
    const row = document.createElement("div");

    const input = document.createElement("input");
    input.name = "skills";
    input.placeholder = "Enter skill";

    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "Remove";

    button.addEventListener("click", () => {
        row.remove();
    });

    row.append(input, button);
    container.append(row);
}

document.querySelector("#addSkill")
    .addEventListener("click", addSkill);
```

**Dynamic skills form**

1\.

2\.

Add skill

Collected form data

{\
 "skills": [\
   "JavaScript",\
   "React"\
 ]\
}
