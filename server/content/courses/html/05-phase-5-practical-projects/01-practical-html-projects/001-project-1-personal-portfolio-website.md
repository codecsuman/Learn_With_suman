---
{
  "schemaVersion": 1,
  "id": "html-phase-5-projects-practical-html-projects-project-1-personal-portfolio-website",
  "slug": "project-1-personal-portfolio-website",
  "title": "Project 1: Personal Portfolio Website",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": ["HTML", "Phase 5", "Project 1", "Portfolio", "Semantic HTML"],
  "role": "lesson",
  "topicGroup": "Practical HTML Projects",
  "difficulty": "intermediate",
  "estimatedMinutes": 12
}
---
## Objective

Build a professional **personal portfolio website** using HTML, CSS and optionally Bootstrap to showcase your skills, education and projects.

## Required Sections

- Header and navigation
- Hero introduction with your photo and a “Hire Me” call-to-action button
- About me
- Technical skills (progress bars or skill lists)
- Education
- Projects with GitHub and live demo links
- Resume download link
- Contact form
- Footer and social links

## Required Pages

| Page | Purpose |
| --- | --- |
| `index.html` | Home page with hero, about summary, featured skills and projects |
| `about.html` | Detailed information on education, experience and interests |
| `projects.html` | Gallery or list of projects with descriptions and links |
| `contact.html` | Contact form with name, email and message fields |

## Suggested Folder Structure

```plaintext
portfolio/
├── index.html
├── about.html
├── projects.html
├── contact.html
├── assets/
│   ├── images/
│   │   ├── profile.jpg
│   │   └── project-1.jpg
│   └── resume.pdf
├── css/
│   └── style.css
└── js/
    └── app.js
```

## HTML Concepts Practised

Headings, paragraphs, images, hyperlinks, lists, semantic elements, forms, tables and document metadata.

## Step 1: Set Up the Document Head

Each page should have its own unique title and description:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Home | Suman's Portfolio</title>
    <meta name="description" content="Portfolio of Suman, a MERN stack developer building modern web applications.">
    <link rel="stylesheet" href="css/style.css">
    <script src="js/app.js" defer></script>
</head>
```

## Step 2: Build the Header and Navigation

```html
<header class="site-header">
    <nav aria-label="Main navigation">
        <a href="index.html" aria-current="page">Home</a>
        <a href="about.html">About</a>
        <a href="projects.html">Projects</a>
        <a href="contact.html">Contact</a>
    </nav>
</header>
```

Use `aria-current="page"` to mark the current page in the navigation.

## Step 3: Build the Hero Section

```html
<main>
    <section class="hero" aria-labelledby="hero-title">
        <img
            src="assets/images/profile.jpg"
            alt="Portrait of Suman"
            width="240"
            height="240"
        >
        <h1 id="hero-title">Hi, I'm Suman</h1>
        <p>MERN stack developer passionate about clean, accessible web experiences.</p>
        <a class="btn" href="contact.html">Hire Me</a>
    </section>
```

## Step 4: Add About, Skills, Education and Featured Projects

```html
    <section id="about" aria-labelledby="about-title">
        <h2 id="about-title">About Me</h2>
        <p>I build full-stack applications using HTML, CSS, JavaScript, React, Node.js and MongoDB.</p>
    </section>

    <section id="skills" aria-labelledby="skills-title">
        <h2 id="skills-title">Technical Skills</h2>
        <ul>
            <li>HTML5 and semantic markup</li>
            <li>CSS Grid, Flexbox and responsive design</li>
            <li>JavaScript and DOM APIs</li>
            <li>React, Node.js, Express and MongoDB</li>
        </ul>
    </section>

    <section id="education" aria-labelledby="education-title">
        <h2 id="education-title">Education</h2>
        <table>
            <caption>Education History</caption>
            <thead>
                <tr>
                    <th scope="col">Qualification</th>
                    <th scope="col">Institution</th>
                    <th scope="col">Year</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>B.Tech in Computer Science</td>
                    <td>Your University</td>
                    <td>2022</td>
                </tr>
            </tbody>
        </table>
    </section>

    <section id="projects" aria-labelledby="projects-title">
        <h2 id="projects-title">Featured Projects</h2>

        <article>
            <h3>Learn With Suman LMS</h3>
            <p>A MERN learning management system with structured courses and progress tracking.</p>
            <a href="https://github.com/your-username/lms">GitHub Repository</a>
            <a href="https://example.com/lms">Live Demo</a>
        </article>
    </section>
```

Replace the sample institution and links with your real details before publishing.

## Step 5: Add Resume Download and Contact Form

```html
    <section id="resume" aria-labelledby="resume-title">
        <h2 id="resume-title">Resume</h2>
        <a href="assets/resume.pdf" download="Suman-Resume.pdf">Download Resume</a>
    </section>

    <section id="contact" aria-labelledby="contact-title">
        <h2 id="contact-title">Contact Me</h2>
        <form action="contact.html" method="post">
            <label for="name">Name</label>
            <input type="text" id="name" name="name" autocomplete="name" required>

            <label for="email">Email</label>
            <input type="email" id="email" name="email" autocomplete="email" required>

            <label for="message">Message</label>
            <textarea id="message" name="message" rows="5" required></textarea>

            <button type="submit">Send Message</button>
        </form>
    </section>
</main>

<footer>
    <p>&copy; 2026 Suman. All rights reserved.</p>
    <a href="https://github.com/your-username" rel="noopener noreferrer">GitHub</a>
    <a href="https://www.linkedin.com/in/your-profile" rel="noopener noreferrer">LinkedIn</a>
</footer>
```

## Step 6: Add Bootstrap (Optional)

If you use Bootstrap, link it in the head and apply its classes to the same semantic HTML:

```html
<link
    rel="stylesheet"
    href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
>
```

Use Bootstrap's navbar, grid and button classes, but keep proper landmarks, labels and button types.

## Accessibility & SEO Checklist

- One `<h1>` per page, followed by logical `h2`/`h3` headings.
- Every image has descriptive `alt` text; decorative images use `alt=""`.
- Every form control has a matching label.
- Navigation has `aria-label="Main navigation"`.
- Unique `<title>` and meta description on each page.
- Focus styles are visible and keyboard navigation works.
- External links that open in new tabs include `rel="noopener noreferrer"`.

## Validation Checklist

- [ ] All four pages link to each other correctly.
- [ ] Folder paths for images, CSS, JS and resume are valid.
- [ ] W3C Nu HTML Checker reports no errors.
- [ ] Contact form fields all have `name` attributes and labels.
- [ ] Resume download link works.
- [ ] Layout works on mobile and desktop.

## Deliverables

Submit the four HTML pages, the external stylesheet and script, and any images or resume files. The HTML must be valid, semantic and responsive-ready.
