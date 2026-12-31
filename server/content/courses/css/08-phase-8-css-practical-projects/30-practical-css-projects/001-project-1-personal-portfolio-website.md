---
{
  "schemaVersion": 1,
  "id": "css-phase-8-projects-practical-css-projects-project-1-personal-portfolio-website",
  "slug": "project-1-personal-portfolio-website",
  "title": "Project 1: Personal Portfolio Website",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "CSS",
    "Phase 8",
    "Project 1",
    "Portfolio",
    "Responsive Design"
  ],
  "role": "lesson",
  "topicGroup": "Practical CSS Projects",
  "difficulty": "beginner",
  "estimatedMinutes": 30
}
---
## Objective

Build a professional responsive website to showcase your skills, projects and contact information. This first practical project combines typography, custom properties, Flexbox, Grid, fluid typography, transitions, transforms and accessibility into a polished personal portfolio.

## Difficulty

**Beginner**

## Skill Focus

- Semantic HTML structure
- CSS custom properties and theming tokens
- Flexbox for navigation and alignment
- CSS Grid for project cards
- Responsive `auto-fit` and `minmax()` grids
- Fluid typography with `clamp()`
- Transitions and transforms for subtle interaction
- Focus-visible accessibility and reduced-motion support

## Required Sections

- Navigation bar and hero section
- About me and technical skills
- Project showcase
- Education and experience
- Resume and contact section
- Responsive footer

The starter below builds the navigation, hero and project showcase. Add the remaining required sections and footer as part of the complete deliverable.

## Suggested Folder Structure

```plaintext
portfolio/
├── index.html
├── style.css
├── resume.pdf
└── assets/
    └── images/
        └── project-previews/
```

## Preview Goal

The header shows the brand **SUMAN.DEV** with links to About, Projects and Contact. The hero greets the visitor with “Hello, I'm Suman”, a large “Full Stack Developer” headline, a short description, and primary actions such as “View Projects” and “Resume”. A featured projects grid follows with cards for Job Portal, Social App and Learning App, each labelled MERN Stack.

## HTML

```html
<header class="navbar">
    <a class="logo" href="#">SUMAN.DEV</a>

    <nav>
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
    </nav>
</header>

<main>
    <section class="hero">
        <div>
            <p>Hello, I'm Suman</p>
            <h1>Full Stack Developer</h1>
            <p>I build modern web applications.</p>
            <a class="button" href="#projects">
                View Projects
            </a>
        </div>
    </section>

    <section id="projects">
        <h2>My Projects</h2>

        <div class="project-grid">
            <article class="card">
                <h3>Job Portal</h3>
                <p>MERN Stack application</p>
            </article>

            <article class="card">
                <h3>Social Application</h3>
                <p>Full stack social platform</p>
            </article>

            <article class="card">
                <h3>Learning Platform</h3>
                <p>Responsive learning website</p>
            </article>
        </div>
    </section>
</main>
```

## CSS

```css
:root {
    --bg: #0f172a;
    --surface: #1e293b;
    --text: #f1f5f9;
    --accent: #60a5fa;
}

* {
    box-sizing: border-box;
}

body {
    margin: 0;
    font-family: Arial, sans-serif;
    background: var(--bg);
    color: var(--text);
    line-height: 1.6;
}

.navbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 16px;
    padding: 20px 5%;
}

.navbar nav {
    display: flex;
    gap: 20px;
    flex-wrap: wrap;
}

a {
    color: inherit;
    text-decoration: none;
}

.logo {
    color: var(--accent);
    font-weight: bold;
}

.hero {
    min-height: 70vh;
    display: grid;
    align-items: center;
    padding: 40px 5%;
}

.hero h1 {
    font-size: clamp(2rem, 6vw, 4rem);
    line-height: 1.2;
}

.button {
    display: inline-block;
    padding: 12px 24px;
    background: #2563eb;
    border-radius: 8px;
    transition: transform 200ms ease;
}

.button:hover {
    transform: translateY(-3px);
}

#projects {
    padding: 40px 5%;
}

.project-grid {
    display: grid;
    grid-template-columns:
        repeat(auto-fit, minmax(min(100%, 250px), 1fr));
    gap: 24px;
}

.card {
    padding: 24px;
    background: var(--surface);
    border-radius: 16px;
    transition: transform 250ms ease;
}

.card:hover {
    transform: translateY(-5px);
}

a:focus-visible {
    outline: 3px solid var(--accent);
    outline-offset: 4px;
}

@media (prefers-reduced-motion: reduce) {
    .card,
    .button {
        transition: none;
    }
}
```

## How It Works

- Custom properties on `:root` define a compact dark theme: page background, card surface, text colour and accent.
- The global reset sets `box-sizing: border-box` and removes body margin so spacing is predictable.
- The navbar uses Flexbox with `justify-content: space-between`, `align-items: center` and `flex-wrap: wrap`, keeping the brand and links usable on narrow screens.
- The hero is a single-column Grid with `min-height: 70vh` and `align-items: center`, vertically centring the introduction.
- `clamp(2rem, 6vw, 4rem)` makes the main heading fluid between a 2rem minimum and 4rem maximum.
- The project grid uses `repeat(auto-fit, minmax(min(100%, 250px), 1fr))` so cards automatically wrap into one, two or three columns as space permits.
- Cards and the button use short transforms for subtle hover feedback.
- `:focus-visible` gives keyboard users a high-contrast outline, while reduced-motion mode removes hover transitions.

## Responsive Behaviour

| Viewport | Expected behaviour |
| --- | --- |
| 320px | Brand and navigation wrap cleanly; hero text remains legible; project cards stack in one column; no horizontal scroll |
| 600px | Project cards flow into two columns where 250px minimums fit with gaps |
| 900px and above | Larger hero heading up to 4rem; project cards form a three-column feature row |
| Zoomed text | Fluid heading and wrapping layout keep content readable without clipping |

## Accessibility Checklist

- [ ] Use one visible page `<h1>` and a logical heading order for sections.
- [ ] Add descriptive link text; navigation links point to real section IDs.
- [ ] Keep `:focus-visible` outlines visible on every link and button.
- [ ] Add `aria-label="Main navigation"` to the `<nav>` landmark.
- [ ] Ensure text contrast meets WCAG AA against the dark background.
- [ ] Give the resume link an accessible label and a downloadable PDF filename.
- [ ] Respect `prefers-reduced-motion` for hover transforms.
- [ ] Make hover effects optional so content remains understandable without hover.

## Validation Checklist

- [ ] Header, hero and project showcase render without console errors.
- [ ] All anchor links navigate to existing sections.
- [ ] Project cards align and stay equal height where content allows.
- [ ] The layout works at 320px, 768px and 1280px widths.
- [ ] Keyboard Tab order follows brand → navigation → hero action → project links.
- [ ] No horizontal overflow appears at any viewport.
- [ ] Reduced-motion mode removes motion but keeps hover colour/focus clues.

## Deliverables

1. A complete `index.html` containing every required section: navigation/hero, about and skills, project showcase, education and experience, resume and contact, and a responsive footer.
2. A `style.css` with the supplied starter expanded for the additional sections.
3. A downloadable `resume.pdf` placeholder or real resume.
4. At least three project cards with accurate descriptions and optional live/GitHub links.

## Extension Challenge

- Add an About section with a technical skills list or progress bars.
- Add Education and Experience cards aligned with CSS Grid or Flexbox.
- Add a contact section with accessible labeled form fields or direct contact links.
- Add a project filter or theme toggle using CSS custom properties.
- Add a responsive footer with social links and a current-year copyright note.

## Key Points to Remember

- Use semantic landmarks (`header`, `nav`, `main`, `section`, `footer`) to structure the page.
- Design tokens in `:root` keep colors consistent and easy to theme.
- Flexbox is ideal for the navigation row; Grid is ideal for the project card collection.
- Fluid `clamp()` typography scales smoothly without many media queries.
- `min(100%, 250px)` prevents Grid tracks from overflowing narrow screens.
- Focus-visible styles and reduced-motion support make interactions accessible.
- A starter layout is a foundation: complete every required section before calling the project finished.
