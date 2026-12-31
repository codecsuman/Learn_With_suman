---
{
  "schemaVersion": 1,
  "id": "css-phase-1-fundamentals-project-and-practice-phase-1-mini-project-interview-and-exercises",
  "slug": "phase-1-mini-project-interview-and-exercises",
  "title": "Phase 1: Mini Project, Interview Questions & Practice Exercises",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "CSS",
    "Phase 1",
    "Mini Project",
    "Interview Questions",
    "Practice Exercises"
  ],
  "role": "lesson",
  "topicGroup": "Phase 1: Mini Project & Practice",
  "difficulty": "beginner",
  "estimatedMinutes": 25
}
---
This phase wrap-up combines everything from Chapters 1–5 in a practical profile card, then checks understanding with interview questions and ten coding exercises.

## Phase 1 Practical Mini Project: Modern Profile Card

This project combines selectors, colours, backgrounds, units and basic styling.

### Preview

```text
+----------------------------------+
|                SJ                |
|                                  |
|          Suman Jhanp             |
|      MERN Stack Developer        |
|                                  |
|  Passionate about building       |
|  modern and responsive web       |
|  applications.                   |
|                                  |
|  [HTML] [CSS] [JavaScript]       |
|  [React]                         |
|                                  |
|      [ View Profile ]            |
+----------------------------------+
```

The card sits centered on a dark page, with a circular gradient avatar, a clear heading, role subtitle, description, skill chips and a full-width gradient button.

### HTML

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport"
          content="width=device-width, initial-scale=1.0">

    <title>Profile Card</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <div class="card">

        <div class="avatar">SJ</div>

        <h1>Suman Jhanp</h1>

        <p class="role">MERN Stack Developer</p>

        <p class="description">
            Passionate about building modern
            and responsive web applications.
        </p>

        <div class="skills">
            <span>HTML</span>
            <span>CSS</span>
            <span>JavaScript</span>
            <span>React</span>
        </div>

        <button>View Profile</button>

    </div>

</body>
</html>
```

### CSS

```css
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    min-height: 100vh;
    background-color: #0f172a;
    font-family: Arial, sans-serif;
    display: grid;
    place-items: center;
    padding: 20px;
}

.card {
    width: min(100%, 350px);
    background-color: #1e293b;
    padding: 30px;
    border: 1px solid #334155;
    border-radius: 20px;
    text-align: center;
    color: white;
}

.avatar {
    width: 80px;
    height: 80px;
    margin: 0 auto 20px;
    border-radius: 50%;
    background: linear-gradient(
        135deg, #2563eb, #9333ea
    );
    line-height: 80px;
    font-size: 28px;
    font-weight: bold;
}

h1 {
    font-size: 26px;
    margin-bottom: 10px;
}

.role {
    color: #93c5fd;
    margin-bottom: 15px;
}

.description {
    color: #cbd5e1;
    line-height: 1.6;
}

.skills {
    margin: 20px 0;
}

.skills span {
    display: inline-block;
    background-color: #334155;
    padding: 8px 10px;
    margin: 4px;
    border-radius: 6px;
    font-size: 13px;
}

button {
    width: 100%;
    padding: 12px;
    border: none;
    border-radius: 10px;
    color: white;
    background: linear-gradient(
        135deg, #2563eb, #9333ea
    );
    font-size: 16px;
    cursor: pointer;
}

button:hover {
    background: linear-gradient(
        135deg, #9333ea, #2563eb
    );
}
```

### How the project works

- The universal reset removes default margins and padding and applies `box-sizing: border-box`.
- `body` uses `display: grid` with `place-items: center` to center the card in the viewport.
- `.card` uses `width: min(100%, 350px)` so it shrinks on small screens and stops at 350px on larger screens.
- `.avatar` uses a linear gradient background and `border-radius: 50%` to create a circular badge.
- The skills are inline-block chips that wrap naturally onto new lines.
- The button uses a gradient background and reverses the gradient on hover.

This mini-project also introduces a few properties from later chapters, such as Grid, padding and border radius. These will be explained individually in their respective chapters.

### Accessibility and quality improvements

Try these improvements after getting the original version working:

1. Add `type="button"` to the button and provide a visible `:focus-visible` outline for keyboard users.
2. Ensure the avatar text is treated appropriately by assistive technology, or replace it with an image that has meaningful `alt` text when a real photo is used.
3. Check all text colours against their backgrounds for contrast.
4. Keep the card readable when the browser font size is enlarged.
5. Test the layout at 320px width and above.
6. Respect `prefers-reduced-motion` if you add motion later.

### Extension challenges

- Add a light/dark theme toggle using CSS custom properties.
- Add a second card layout using Flexbox.
- Replace the gradient avatar with a real profile photo using `background-image` and `background-size: cover`.
- Add a short status badge with an accessible label.

### Acceptance checklist

- [ ] The card is centered and responsive.
- [ ] The avatar is circular with a gradient background.
- [ ] All four skill chips wrap cleanly.
- [ ] The button has hover and focus feedback.
- [ ] The stylesheet is external and linked correctly.
- [ ] Colour contrast is checked and readable.

## Phase 1 Interview Questions and Answers

**1. What is CSS?**  
CSS (Cascading Style Sheets) is a stylesheet language used to describe the presentation, appearance and layout of HTML documents.

**2. Why is CSS called cascading?**  
Because multiple rule sources can style the same element, and the browser resolves conflicts through the cascade: importance, cascade layers, specificity, source order and inheritance. The winning declaration is chosen through this cascading process.

**3. What are the three ways to add CSS?**  
Inline CSS using the `style` attribute, internal CSS using a `<style>` element and external CSS using a `<link>` element to a `.css` file.

**4. What is the difference between class and ID selectors?**  
A class selector starts with `.`, can be reused on many elements and is preferred for reusable styles. An ID selector starts with `#`, should be unique in the document and has higher specificity.

**5. What is the difference between `em` and `rem`?**  
`em` is relative to the element's font size (or inherited font size for `font-size`), so it can compound through nested elements. `rem` is relative to the root element's font size, giving more predictable consistency.

**6. What is the difference between RGB and RGBA?**  
RGB defines red, green and blue channels. RGBA adds an alpha channel that controls transparency from `0` to `1` or `0%` to `100%`.

**7. What is the difference between a pseudo-class and a pseudo-element?**  
A pseudo-class selects an element in a state or condition using a single colon, such as `:hover` or `:focus`. A pseudo-element styles a specific part of an element or generates content using double colons, such as `::before` or `::first-letter`.

**8. What is the universal selector?**  
The `*` selector matches all elements within its scope. It is often used in resets but should be used carefully in large projects.

**9. What is the difference between `cover` and `contain`?**  
`cover` scales a background image to fill the entire area and may crop it. `contain` ensures the whole image is visible and may leave empty space.

**10. What is the purpose of `clamp()`?**  
`clamp(minimum, preferred, maximum)` clamps a fluid value between a lower and upper bound, commonly used for responsive typography and spacing.

**11. What is a descendant selector?**  
A selector written as `A B` that matches every `B` nested anywhere inside an `A`, at any depth.

**12. What is the difference between `+` and `~` selectors?**  
`+` selects the immediately following sibling, while `~` selects all following siblings that share the same parent.

**13. Can CSS support multiple backgrounds?**  
Yes. Separate background layers with commas in `background-image` or the `background` shorthand. The first listed layer is drawn on top.

**14. What is CSSOM?**  
The CSS Object Model is the browser's parsed representation of CSS rules and styles. It is combined with the DOM to build the render tree and can be inspected or modified through JavaScript.

**15. What are viewport units?**  
Units relative to the viewport dimensions, including `vw`, `vh`, `vmin`, `vmax` and modern mobile height variants `dvh`, `svh` and `lvh`.

## Phase 1 Practice Exercises

Track your progress as you complete each exercise. Aim for 10 of 10 completed.

- [ ] 1. Create an HTML page using inline CSS.
- [ ] 2. Create a webpage using internal CSS.
- [ ] 3. Connect an external CSS file to HTML.
- [ ] 4. Style five paragraphs using class selectors.
- [ ] 5. Practice ID and grouping selectors.
- [ ] 6. Create examples of all four CSS combinators.
- [ ] 7. Design a button using `:hover` and `:active`.
- [ ] 8. Create a colour palette using HEX, RGB and HSL.
- [ ] 9. Create three different gradient backgrounds.
- [ ] 10. Build the Modern Profile Card without copying the solution.

### Self-check tips

| Exercise | Quick check |
| --- | --- |
| Inline CSS | The `style` attribute is attached directly to one element |
| Internal CSS | A `<style>` block appears inside the document head and uses selectors |
| External CSS | The stylesheet loads in the Network panel with no 404 error |
| Five paragraphs | One reusable class styles all five paragraphs |
| ID and grouping | IDs are unique; grouped selectors use commas |
| Four combinators | You demonstrate space, `>`, `+` and `~` with correct HTML relationships |
| Button states | Hover and active states are visibly different and keyboard focus is visible |
| Colour palette | The same colours can be represented in HEX, RGB and HSL |
| Gradients | You build linear, radial and conic gradients with distinct visual results |
| Profile Card | The layout is responsive, readable and built from your own code |

## Complete CSS Course Progress

| Phase | Chapters | Coverage in this answer |
| --- | --- | --- |
| 1. CSS Fundamentals | 1–5 | Covered |
| 2. Styling & Typography | 6–9 | Pending |
| 3. Layout Mastery | 10–13 | Pending |
| 4. Responsive Design | 14–16 | Pending |
| 5. Effects & Animations | 17–20 | Pending |
| 6. Advanced CSS | 21–25 | Pending |
| 7. Professional CSS | 26–29 | Pending |
| 8. Practical Projects | 5 projects | Pending |

**Syllabus coverage**

**16.7%**

5 of 30 learning sections covered, including the practical-project section in the total.

This syllabus was divided into phases to provide detailed explanations rather than compressing all topics into short definitions.

**Next: Phase 2 – CSS Styling & Typography.**
