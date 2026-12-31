---
{
  "schemaVersion": 1,
  "id": "css-phase-7-professional-css-accessibility-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 26: CSS Accessibility — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "CSS",
    "Phase 7",
    "Chapter 26",
    "Accessibility",
    "WCAG",
    "Focus",
    "Reduced Motion"
  ],
  "role": "lesson",
  "topicGroup": "Chapter 26: CSS Accessibility",
  "difficulty": "advanced",
  "estimatedMinutes": 24
}
---
Web accessibility ensures that websites can be used by people with different abilities, devices and interaction methods. CSS plays a major role in contrast, focus visibility, readable layouts, motion preferences and screen-reader-friendly content.

## 26.1 Color contrast

Text must have sufficient contrast against its background.

WCAG AA contrast requirements:

| Content | Minimum contrast |
| --- | --- |
| Normal text | 4.5:1 |
| Large text | 3:1 |
| Relevant UI component boundaries | 3:1 |
| Relevant graphical objects | 3:1 |

Large text generally means at least 18pt regular or 14pt bold. Contrast is measured as a luminance ratio between foreground and background colors, ranging from 1:1 (identical) to 21:1 (black on white). WCAG AAA requires 7:1 for normal text and 4.5:1 for large text.

### Interactive contrast checker

A typical contrast checker shows a sample heading and body text with editable text and background HEX colors. The supplied example uses an accessible blue heading and body treatment that produces:

| Check | Result |
| --- | --- |
| Contrast ratio | **4.76:1** |
| AA normal text | Pass |
| AA large text | Pass |
| AAA normal text | Fail |
| AAA large text | Pass |

The ratio 4.76:1 meets AA for both normal and large text and meets AAA for large text, but it does not reach AAA's 7:1 threshold for normal text. Changing either HEX color recalculates the ratio and pass/fail rows immediately.

### How to apply contrast in CSS

```css
:root {
    --bg: #f8fafc;
    --text: #0f172a;
    --muted: #475569;
    --accent: #1d4ed8;
}

body {
    background: var(--bg);
    color: var(--text);
}

.muted {
    color: var(--muted);
}

a {
    color: var(--accent);
}
```

Do not rely on colour alone to communicate meaning. Links need an underline or other non-colour cue, error states need text or icons, and focus indicators must remain visible in both themes. Check text over gradients, images and translucent glass surfaces, not just solid backgrounds.

### Practical applications

- Body text should target at least 4.5:1 against its surface.
- Large headings and display text can use 3:1, but higher contrast is usually better.
- Form input borders and meaningful icon controls need 3:1 contrast against adjacent colors.
- Placeholder text is not a substitute for visible labels; if used, keep it readable.
- Recheck contrast whenever a dark theme, accent picker or custom background is added.

## 26.2 Accessible focus states

Do not remove outlines without providing a visible replacement.

Incorrect:

```css
button:focus {
    outline: none;
}
```

Better:

```css
button:focus-visible,
a:focus-visible,
input:focus-visible {
    outline: 3px solid #2563eb;
    outline-offset: 4px;
}
```

`:focus-visible` applies a visible indicator when the browser determines focus should be apparent, especially for keyboard users. The outline should have strong contrast against both the component and its surrounding background, should not be clipped by `overflow: hidden` on ancestors and should remain visible in forced-colors/high-contrast modes.

### Working principle

Focus is the state of the element that will receive keyboard input. Users navigating with Tab, Shift+Tab, arrow keys or assistive technology need to know which element is active. Removing outlines makes keyboard navigation impossible to follow visually. Style focus deliberately instead of removing it, and test both light and dark backgrounds.

### Focus styling tips

- Use `outline` rather than only `box-shadow`, because outlines work in forced-colors mode and do not affect layout.
- Use `outline-offset` to separate the ring from the element edge.
- Provide a focus style for links, buttons, inputs, selects, textareas, summaries and custom controls.
- If using `:focus-within` on a wrapper, still style the actual focused child.
- Never rely on hover alone; keyboard and touch users need equivalent states.

## 26.3 Keyboard navigation

Users should be able to navigate interactive elements using Tab, Shift+Tab, Enter and other appropriate keyboard controls.

Prefer native interactive HTML:

```html
<button type="button">Submit</button>
```

Instead of:

```html
<div class="button">Submit</div>
```

CSS cannot make a non-interactive element fully keyboard accessible by itself. A `<div>` styled like a button is not focusable, does not activate with Enter or Space and lacks an accessible role unless JavaScript and ARIA are added correctly. Native `<button>`, `<a href>`, `<input>`, `<select>`, `<textarea>` and `<details>`/`<summary>` provide keyboard behaviour for free.

### Practical checklist

- Use semantic HTML for controls.
- Ensure the visual focus order follows a logical reading order.
- Do not use positive `tabindex` values to reorder focus; they create confusing sequences.
- Make skip links visible on focus so keyboard users can jump past repeated navigation.
- If building custom widgets with JavaScript, manage focus, roles and keyboard interactions carefully and test with assistive technology.

## 26.4 Accessible forms

```html
<label for="email">Email address</label>

<input
    id="email"
    type="email"
    aria-describedby="email-help"
    required
>

<p id="email-help">
    Enter a valid email address.
</p>
```

```css
label {
    display: block;
    margin-bottom: 8px;
    font-weight: 600;
}

input {
    width: 100%;
    padding: 12px;
    border: 1px solid #64748b;
    border-radius: 8px;
}

input:focus-visible {
    outline: 3px solid #2563eb;
    outline-offset: 2px;
}
```

Error states should include meaningful text or icons rather than relying only on red color.

### How to style form states accessibly

- Keep labels visible and associated with inputs using `for` and `id`.
- Preserve a border color with at least 3:1 contrast against the background.
- Do not remove the browser outline; enhance it with `:focus-visible`.
- Style invalid states with both color and text/icon cues, for example `input[aria-invalid="true"]` plus an error message.
- Make touch targets large enough (commonly at least 44×44 CSS pixels where practical).
- Keep helper text associated with `aria-describedby` so screen readers announce it.
- Test zoom up to 200% and narrow viewports so labels and controls do not overlap.

## 26.5 Reduced motion

Some users experience discomfort, dizziness or nausea from excessive movement.

```css
@media (prefers-reduced-motion: reduce) {

    .animated-card {
        animation: none;
        transition: none;
    }

    html {
        scroll-behavior: auto;
    }

}
```

Provide non-animated alternatives for important status information. Reduced motion should disable or shorten non-essential transitions, keyframe animations, parallax, scroll-driven effects, view transitions and smooth scrolling. Keep essential state changes understandable with static cues such as text, colour, icons or borders.

### Working principle

`prefers-reduced-motion` reflects an operating-system or browser setting. `reduce` means the user prefers less motion; it does not necessarily mean zero motion, but disabling decorative motion is the safest default. `no-preference` is the other common value. Use the media query to simplify rather than remove content.

### Practical motion checklist

- Disable infinite spinners only if a static loading message replaces them.
- Remove large transforms, bounce, pulse and parallax effects.
- Set `scroll-behavior: auto` when smooth scrolling is enabled globally.
- Provide a pause control for long or essential animations where relevant.
- Do not hide information that appears only after an animation completes under reduced motion.

## 26.6 Screen-reader-friendly CSS

Visually hide content while keeping it available to assistive technologies.

```css
.sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
    border: 0;
}
```

Example:

```html
<button>
    <svg aria-hidden="true">
        <!-- Search icon -->
    </svg>

    <span class="sr-only">Search</span>
</button>
```

Unlike `display: none`, this pattern normally preserves the accessible text. It keeps the element in the accessibility tree while removing it visually. Use it for icon-only button labels, skip links that become visible on focus, form hints and status text.

### Important differences

| Technique | Visual result | Accessibility tree | Layout space |
| --- | --- | --- | --- |
| `display: none` | Hidden | Usually removed | No |
| `visibility: hidden` | Hidden | Usually removed | Yes |
| `.sr-only` pattern | Hidden visually | Preserved | Effectively removed |
| `aria-hidden="true"` | Visible unless styled otherwise | Hidden from screen readers | Unchanged |

Do not hide focusable controls with `display: none` if keyboard users are expected to reach them. For icon-only buttons, hide the decorative icon from screen readers with `aria-hidden="true"` and provide an `.sr-only` text label inside the button.

## Mini-Project: Accessible Sign-Up Form

Build a responsive sign-up form that demonstrates contrast, visible focus, keyboard navigation, error messaging, reduced motion and screen-reader text.

### Requirements

- Visible labels and helper text for every input.
- Native `<button type="submit">` and a proper `<form>`.
- Focus-visible ring on all inputs and buttons.
- Invalid state styled with color, text and `aria-invalid`.
- A visually hidden status message announced with `role="status"`.
- Reduced-motion media query disabling unnecessary transitions.
- Color palette that targets at least 4.5:1 for normal text.

### HTML

```html
<main class="signup-page">
    <form class="signup-form" novalidate>
        <header class="signup-form__header">
            <p class="eyebrow">Learn With Suman</p>
            <h1>Create your account</h1>
            <p class="intro">Start tracking your CSS and MERN progress.</p>
        </header>

        <div class="field">
            <label for="name">Full name</label>
            <input id="name" name="name" type="text" autocomplete="name" required>
        </div>

        <div class="field field--error">
            <label for="signup-email">Email address</label>
            <input
                id="signup-email"
                name="email"
                type="email"
                autocomplete="email"
                aria-describedby="email-error"
                aria-invalid="true"
                required
            >
            <p class="error-text" id="email-error">Enter a valid email address.</p>
        </div>

        <div class="field">
            <label for="password">Password</label>
            <input
                id="password"
                name="password"
                type="password"
                autocomplete="new-password"
                aria-describedby="password-help"
                required
            >
            <p class="help-text" id="password-help">Use at least 8 characters.</p>
        </div>

        <button type="submit">Create account</button>

        <p class="sr-only" role="status">
            Form is ready. Fix the email address to continue.
        </p>
    </form>
</main>
```

### CSS

```css
:root {
    --bg: #f8fafc;
    --surface: #ffffff;
    --text: #0f172a;
    --muted: #475569;
    --border: #64748b;
    --accent: #1d4ed8;
    --error: #b91c1c;
}

* {
    box-sizing: border-box;
}

body {
    margin: 0;
    min-height: 100vh;
    font-family: Arial, sans-serif;
    background: var(--bg);
    color: var(--text);
}

.signup-page {
    min-height: 100vh;
    display: grid;
    place-items: center;
    padding: 24px;
}

.signup-form {
    width: min(100%, 460px);
    padding: clamp(22px, 5vw, 40px);
    background: var(--surface);
    border: 1px solid #cbd5e1;
    border-radius: 20px;
    box-shadow: 0 16px 40px rgb(15 23 42 / 10%);
}

.signup-form__header {
    margin-bottom: 24px;
}

.eyebrow {
    margin: 0 0 8px;
    color: var(--accent);
    font-size: 0.78rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
}

.signup-form h1 {
    margin: 0 0 8px;
    font-size: clamp(1.6rem, 4vw, 2.2rem);
    line-height: 1.15;
}

.intro {
    margin: 0;
    color: var(--muted);
    line-height: 1.6;
}

.field {
    margin-bottom: 18px;
}

.field label {
    display: block;
    margin-bottom: 8px;
    font-weight: 700;
}

.field input {
    width: 100%;
    padding: 12px;
    border: 1px solid var(--border);
    border-radius: 8px;
    font: inherit;
    color: var(--text);
    background: var(--surface);
    transition: border-color 180ms ease, box-shadow 180ms ease;
}

.field input:focus-visible,
.signup-form button:focus-visible {
    outline: 3px solid var(--accent);
    outline-offset: 3px;
}

.field--error input {
    border: 2px solid var(--error);
}

.error-text {
    margin: 6px 0 0;
    color: var(--error);
    font-size: 0.9rem;
    font-weight: 600;
}

.help-text {
    margin: 6px 0 0;
    color: var(--muted);
    font-size: 0.9rem;
}

.signup-form button {
    width: 100%;
    padding: 14px;
    border: 0;
    border-radius: 10px;
    background: var(--accent);
    color: white;
    font: inherit;
    font-weight: 700;
    cursor: pointer;
    transition: background-color 180ms ease;
}

.signup-form button:hover {
    background: #1e40af;
}

.sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
    border: 0;
}

@media (prefers-reduced-motion: reduce) {
    .field input,
    .signup-form button {
        transition: none;
    }
}
```

### Acceptance checklist

- [ ] Every input has a visible associated label and helper/error text where needed.
- [ ] Tab order moves logically from name to email to password to submit.
- [ ] Every focused control shows a high-contrast outline.
- [ ] The error state includes text and `aria-invalid`, not color alone.
- [ ] The status message is available to screen readers.
- [ ] Text contrast is at least 4.5:1 in the default palette.
- [ ] Reduced-motion mode removes transitions.
- [ ] The layout remains usable at 320px width and at 200% zoom.

## Key Points to Remember

- WCAG AA requires 4.5:1 for normal text and 3:1 for large text, UI boundaries and meaningful graphics.
- Large text is generally at least 18pt regular or 14pt bold; AAA requires 7:1 for normal text and 4.5:1 for large text.
- Never rely on colour alone to convey state or meaning.
- Use `:focus-visible` with a high-contrast `outline` and `outline-offset`; never remove focus outlines without a replacement.
- Prefer native interactive HTML for keyboard accessibility; CSS alone cannot make a `<div>` behave like a button.
- Associate labels and helper text with form controls; style errors with text/icons and `aria-invalid`.
- Honor `prefers-reduced-motion: reduce` for transitions, animations, smooth scrolling and scroll-linked effects.
- The `.sr-only` pattern visually hides content while preserving it for assistive technologies.
- `display: none` removes content from the accessibility tree; the `.sr-only` pattern does not.
- Test keyboard navigation, zoom, contrast and both themes.

## Common Mistakes

| Mistake | Correction |
| --- | --- |
| Using `outline: none` on focus without a replacement | Style `:focus-visible` with a visible high-contrast outline |
| Relying on color alone for errors or links | Add text, icons, underlines or other non-color cues |
| Using placeholder text instead of a label | Keep a visible `<label>` associated with every input |
| Building buttons from non-interactive `<div>` elements | Use native `<button>` or add complete keyboard/ARIA behavior with JavaScript |
| Checking contrast only on solid white backgrounds | Test actual surfaces, gradients, images and both themes |
| Hiding essential content with `display: none` when screen readers need it | Use the `.sr-only` pattern for visual-only hiding |
| Leaving smooth scrolling or looping animations on for reduced-motion users | Disable or simplify them in `@media (prefers-reduced-motion: reduce)` |
| Letting `overflow: hidden` clip focus rings | Add spacing/padding or avoid clipping focus indicators |
| Assuming automated audits catch every issue | Combine tools with manual keyboard and screen-reader testing |

## Practice Tasks

1. Check body text and a button in your project against WCAG AA contrast.
2. Use a contrast checker to test a heading at both AA and AAA thresholds.
3. Replace an `outline: none` rule with a visible `:focus-visible` style.
4. Navigate a form using only Tab, Shift+Tab, Enter and Space.
5. Replace a `<div class="button">` with a native `<button>`.
6. Build a labeled form with helper text and an `aria-describedby` error message.
7. Add `aria-invalid` and visible error styling to an invalid input.
8. Apply `prefers-reduced-motion: reduce` to a component with transitions and animations.
9. Create an `.sr-only` class and use it to label an icon-only button.
10. Complete the Accessible Sign-Up Form mini project.

## Interview Questions

**1. What is web accessibility?**  
Designing and building websites so people with different abilities, devices and interaction methods can perceive, understand, navigate and operate them.

**2. What contrast ratio does WCAG AA require for normal and large text?**  
At least 4.5:1 for normal text and 3:1 for large text, which is generally 18pt regular or 14pt bold and above.

**3. What does a 4.76:1 contrast ratio pass?**  
It passes AA for normal and large text and AAA for large text, but fails AAA for normal text because that requires 7:1.

**4. Why should you avoid `outline: none` on focus?**  
Keyboard users need a visible focus indicator to know which element is active. Removing outlines without a replacement makes navigation inaccessible.

**5. What is the difference between `:focus` and `:focus-visible`?**  
`:focus` applies whenever an element has focus, including mouse clicks. `:focus-visible` lets the browser show focus styles when a visible indication is most appropriate, such as keyboard navigation.

**6. Why is native HTML preferable to a styled `<div>` for buttons?**  
Native buttons are focusable, keyboard-operable with Enter/Space, exposed with the correct role and support assistive technologies without custom JavaScript and ARIA.

**7. How should form errors be communicated?**  
With meaningful text or icons in addition to color, linked through attributes such as `aria-describedby` and `aria-invalid`, while keeping labels visible.

**8. What is `prefers-reduced-motion`?**  
A media feature that reflects whether the user prefers reduced motion. Use `@media (prefers-reduced-motion: reduce)` to disable or simplify non-essential motion.

**9. How does the `.sr-only` pattern work?**  
It visually hides an element using absolute positioning, 1px size, clipping and overflow, while keeping its text in the accessibility tree for screen readers.

**10. What is the difference between `display: none` and `.sr-only`?**  
`display: none` removes the element from layout and normally from the accessibility tree. `.sr-only` hides it visually but preserves it for assistive technologies.

## Quick Revision Checklist

- [ ] I know WCAG AA and AAA contrast thresholds for normal and large text.
- [ ] I can test foreground/background contrast and check UI component contrast.
- [ ] I can style accessible `:focus-visible` outlines.
- [ ] I can build keyboard-navigable interfaces with native HTML.
- [ ] I can create labeled forms with accessible error and helper text.
- [ ] I can apply `prefers-reduced-motion` correctly.
- [ ] I can explain and use the `.sr-only` pattern.
- [ ] I understand the difference between visual hiding and accessibility-tree hiding.
- [ ] I completed the Accessible Sign-Up Form mini project.
