---
{
  "schemaVersion": 1,
  "id": "html-phase-5-projects-practical-html-projects-project-2-student-registration-form",
  "slug": "project-2-student-registration-form",
  "title": "Project 2: Student Registration Form",
  "order": 2,
  "contentStatus": "published",
  "published": true,
  "tags": ["HTML", "Phase 5", "Project 2", "Forms", "Validation", "Accessibility"],
  "role": "lesson",
  "topicGroup": "Practical HTML Projects",
  "difficulty": "intermediate",
  "estimatedMinutes": 11
}
---
## Objective

Create a complete **student registration interface** using different HTML form controls, labels, fieldsets and native validation.

## Required Sections and Fields

| Section | Required Fields |
| --- | --- |
| Personal details | Name, date of birth, gender |
| Contact details | Email, phone, address |
| Education | Course, department, qualification |
| Documents | Photo, resume |
| Account | Username, password |
| Agreement | Terms and conditions |

## HTML Concepts Practised

Labels, fieldsets, legends, radio buttons, checkboxes, file uploads, dropdowns, textareas, input types and validation attributes.

## Suggested Folder Structure

```plaintext
student-registration/
├── index.html
├── css/
│   └── style.css
└── uploads/
    └── (server-side upload directory — not publicly writable in production)
```

## Step 1: Start the Form

Use `method="post"` and `enctype="multipart/form-data"` because the form includes file uploads.

```html
<form action="/register" method="post" enctype="multipart/form-data">
```

> The `/register` endpoint must be implemented by a backend for actual registration. HTML only defines the structure and client-side validation.

## Step 2: Personal Details

```html
<fieldset>
    <legend>Personal Details</legend>

    <label for="full-name">Full Name</label>
    <input
        type="text"
        id="full-name"
        name="fullName"
        autocomplete="name"
        minlength="3"
        maxlength="60"
        required
    >

    <label for="dob">Date of Birth</label>
    <input
        type="date"
        id="dob"
        name="dob"
        max="2026-12-31"
        required
    >

    <fieldset>
        <legend>Gender</legend>

        <label>
            <input type="radio" name="gender" value="male" required>
            Male
        </label>

        <label>
            <input type="radio" name="gender" value="female">
            Female
        </label>

        <label>
            <input type="radio" name="gender" value="other">
            Other
        </label>
    </fieldset>
</fieldset>
```

## Step 3: Contact Details

```html
<fieldset>
    <legend>Contact Details</legend>

    <label for="email">Email</label>
    <input
        type="email"
        id="email"
        name="email"
        autocomplete="email"
        required
    >

    <label for="phone">Phone</label>
    <input
        type="tel"
        id="phone"
        name="phone"
        autocomplete="tel"
        pattern="[0-9]{10}"
        title="Enter a 10-digit phone number"
        required
    >

    <label for="address">Address</label>
    <textarea
        id="address"
        name="address"
        rows="4"
        autocomplete="street-address"
        required
    ></textarea>
</fieldset>
```

## Step 4: Education Details

```html
<fieldset>
    <legend>Education Details</legend>

    <label for="course">Course</label>
    <select id="course" name="course" required>
        <option value="">Select Course</option>
        <option value="btech">B.Tech</option>
        <option value="bca">BCA</option>
        <option value="mca">MCA</option>
        <option value="bsc">B.Sc</option>
    </select>

    <label for="department">Department</label>
    <select id="department" name="department" required>
        <option value="">Select Department</option>
        <option value="cse">Computer Science and Engineering</option>
        <option value="it">Information Technology</option>
        <option value="ece">Electronics and Communication</option>
    </select>

    <label for="qualification">Highest Qualification</label>
    <input
        type="text"
        id="qualification"
        name="qualification"
        placeholder="Example: 12th Passed"
        required
    >
</fieldset>
```

## Step 5: Documents

```html
<fieldset>
    <legend>Documents</legend>

    <label for="photo">Passport-Size Photo</label>
    <input
        type="file"
        id="photo"
        name="photo"
        accept="image/jpeg,image/png"
        required
    >

    <label for="resume">Resume (PDF)</label>
    <input
        type="file"
        id="resume"
        name="resume"
        accept=".pdf,application/pdf"
        required
    >
</fieldset>
```

## Step 6: Account Details

```html
<fieldset>
    <legend>Account Details</legend>

    <label for="username">Username</label>
    <input
        type="text"
        id="username"
        name="username"
        autocomplete="username"
        pattern="[A-Za-z0-9_]{3,20}"
        title="3 to 20 letters, numbers or underscores"
        required
    >

    <label for="password">Password</label>
    <input
        type="password"
        id="password"
        name="password"
        autocomplete="new-password"
        minlength="8"
        required
    >

    <label for="confirm-password">Confirm Password</label>
    <input
        type="password"
        id="confirm-password"
        name="confirmPassword"
        autocomplete="new-password"
        minlength="8"
        required
    >
</fieldset>
```

> Matching the password and confirm-password fields requires JavaScript and server-side verification; HTML alone cannot compare two fields.

## Step 7: Agreement and Buttons

```html
<fieldset>
    <legend>Agreement</legend>

    <label>
        <input type="checkbox" name="terms" value="accepted" required>
        I accept the terms and conditions.
    </label>
</fieldset>

<button type="submit">Register</button>
<button type="reset">Reset Form</button>
```

Close the form with `</form>`.

## Validation Checklist

- [ ] Every input has a visible `<label>` connected by `for`/`id` or wrapping.
- [ ] Every submitted control has a `name` attribute.
- [ ] Related fields are grouped with `<fieldset>` and `<legend>`.
- [ ] Radio buttons share the same `name` and each has a unique `value` and `id`.
- [ ] File inputs specify appropriate `accept` types.
- [ ] Form uses `method="post"` and `enctype="multipart/form-data"`.
- [ ] Buttons have explicit `type` attributes.
- [ ] W3C Nu HTML Checker reports no errors.
- [ ] Keyboard-only users can complete the form in a logical order.

## Accessibility Notes

- Place form hints outside placeholders; use `<p id="...">` and `aria-describedby` where needed.
- Ensure error messages are clear text, not colour alone.
- Keep the tab order logical and focus styles visible.
- Never rely on native validation alone — the backend must validate every field and uploaded file.

## Deliverables

A valid `index.html` containing the complete multi-section registration form, with optional CSS for layout and JavaScript for extra validation such as password matching.
