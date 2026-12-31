---
{
  "schemaVersion": 1,
  "id": "html-phase-5-projects-practical-html-projects-project-3-employee-management-page",
  "slug": "project-3-employee-management-page",
  "title": "Project 3: Employee Management Page",
  "order": 3,
  "contentStatus": "published",
  "published": true,
  "tags": ["HTML", "Phase 5", "Project 3", "Tables", "Dashboard", "Semantic HTML"],
  "role": "lesson",
  "topicGroup": "Practical HTML Projects",
  "difficulty": "intermediate",
  "estimatedMinutes": 12
}
---
## Objective

Build the HTML structure for an **administrative employee management system**.

Required features include:

- Dashboard summary
- Employee table
- Search form
- Department filter
- Employee registration form
- Edit and delete buttons
- Pagination navigation

Actual search, editing, deletion and database storage require JavaScript and backend logic. This project focuses on **accessible, semantic HTML structure**.

## Suggested Folder Structure

```plaintext
employee-management/
├── index.html          (dashboard)
├── employees.html      (employee list, search, filter, pagination)
├── employee-form.html  (add/edit employee)
├── css/
│   └── style.css
└── js/
    └── app.js
```

## Step 1: Semantic Dashboard Layout

```html
<body>
    <header>
        <h1>Employee Management System</h1>
        <nav aria-label="Main navigation">
            <a href="index.html" aria-current="page">Dashboard</a>
            <a href="employees.html">Employees</a>
            <a href="employee-form.html">Add Employee</a>
        </nav>
    </header>

    <main>
        <section aria-labelledby="summary-title">
            <h2 id="summary-title">Dashboard Summary</h2>
            <ul class="stats">
                <li><strong>248</strong> Total Employees</li>
                <li><strong>12</strong> Departments</li>
                <li><strong>6</strong> New This Month</li>
            </ul>
        </section>
    </main>

    <footer>
        <p>&copy; 2026 Employee Management System</p>
    </footer>
</body>
```

## Step 2: Search Form and Department Filter

```html
<section aria-labelledby="employee-list-title">
    <h2 id="employee-list-title">Employees</h2>

    <form action="employees.html" method="get" role="search">
        <label for="search">Search Employees</label>
        <input
            type="search"
            id="search"
            name="q"
            placeholder="Search by name or email"
        >

        <label for="department">Department</label>
        <select id="department" name="department">
            <option value="">All Departments</option>
            <option value="engineering">Engineering</option>
            <option value="design">Design</option>
            <option value="hr">Human Resources</option>
            <option value="finance">Finance</option>
        </select>

        <button type="submit">Search</button>
        <a href="employees.html">Clear Filters</a>
    </form>
```

Using `method="get"` is appropriate for search/filter operations because the filter state can be bookmarked and shared.

## Step 3: Accessible Employee Table

```html
    <table>
        <caption>Employee Directory</caption>
        <thead>
            <tr>
                <th scope="col">ID</th>
                <th scope="col">Name</th>
                <th scope="col">Email</th>
                <th scope="col">Department</th>
                <th scope="col">Designation</th>
                <th scope="col">Actions</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <th scope="row">EMP-001</th>
                <td>Rahul Sharma</td>
                <td><a href="mailto:rahul@example.com">rahul@example.com</a></td>
                <td>Engineering</td>
                <td>Frontend Developer</td>
                <td>
                    <a href="employee-form.html?id=EMP-001" aria-label="Edit Rahul Sharma">Edit</a>
                    <button type="button" aria-label="Delete Rahul Sharma">Delete</button>
                </td>
            </tr>
            <tr>
                <th scope="row">EMP-002</th>
                <td>Amit Verma</td>
                <td><a href="mailto:amit@example.com">amit@example.com</a></td>
                <td>Design</td>
                <td>UI Designer</td>
                <td>
                    <a href="employee-form.html?id=EMP-002" aria-label="Edit Amit Verma">Edit</a>
                    <button type="button" aria-label="Delete Amit Verma">Delete</button>
                </td>
            </tr>
        </tbody>
    </table>
```

### Why these choices matter

- `<caption>` names the table for screen-reader users.
- `<th scope="col">` marks column headers; `<th scope="row">` marks the employee ID row header.
- Edit is a link because it navigates to an edit form.
- Delete is a button because it triggers an action; real deletion needs JavaScript and a `DELETE` API request with confirmation.
- `aria-label` gives each Edit/Delete control a unique accessible name.

## Step 4: Pagination Navigation

```html
    <nav aria-label="Employee list pages">
        <ul class="pagination">
            <li><a href="?page=1" aria-label="Previous page" rel="prev">Previous</a></li>
            <li><a href="?page=1" aria-current="page">1</a></li>
            <li><a href="?page=2">2</a></li>
            <li><a href="?page=3">3</a></li>
            <li><a href="?page=2" aria-label="Next page" rel="next">Next</a></li>
        </ul>
    </nav>
</section>
```

`aria-current="page"` identifies the active page.

## Step 5: Employee Registration Form

```html
<form action="/api/employees" method="post">
    <fieldset>
        <legend>Employee Details</legend>

        <label for="name">Full Name</label>
        <input type="text" id="name" name="name" autocomplete="name" required>

        <label for="email">Email</label>
        <input type="email" id="email" name="email" autocomplete="email" required>

        <label for="phone">Phone</label>
        <input type="tel" id="phone" name="phone" autocomplete="tel">

        <label for="department">Department</label>
        <select id="department" name="department" required>
            <option value="">Select Department</option>
            <option value="engineering">Engineering</option>
            <option value="design">Design</option>
            <option value="hr">Human Resources</option>
            <option value="finance">Finance</option>
        </select>

        <label for="designation">Designation</label>
        <input type="text" id="designation" name="designation" required>

        <label for="joining-date">Joining Date</label>
        <input type="date" id="joining-date" name="joiningDate" required>

        <button type="submit">Save Employee</button>
        <button type="reset">Reset</button>
    </fieldset>
</form>
```

The form uses a reusable fieldset structure that can be shared between add and edit pages. For editing, pre-fill values from the backend and submit with `method="post"` or a `PUT`/`PATCH` request via JavaScript.

## Accessibility & SEO Checklist

- [ ] Landmarks (`header`, `nav`, `main`, `footer`) are used correctly.
- [ ] The employee table has a caption and header cells with `scope`.
- [ ] Search form has a label and a clear submit button.
- [ ] Edit/Delete controls have unique accessible names.
- [ ] Pagination uses `<nav>` with an accessible label and `aria-current`.
- [ ] Forms have labels, `name` attributes and correct button types.
- [ ] Page headings follow a logical hierarchy.

## Validation Checklist

- [ ] W3C validator reports no errors.
- [ ] Table structure is complete and consistent.
- [ ] Search form submits via GET with readable query parameters.
- [ ] All links and form actions point to sensible destinations.
- [ ] Keyboard focus order is logical and visible.

## Deliverables

The HTML structure for the dashboard, employee list page (search, filter, table, pagination) and employee form page, ready for JavaScript and backend integration.
