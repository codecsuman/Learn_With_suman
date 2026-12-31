---
{
  "schemaVersion": 1,
  "id": "css-phase-8-projects-practical-css-projects-project-2-login-and-registration-ui",
  "slug": "project-2-login-and-registration-ui",
  "title": "Project 2: Login & Registration UI",
  "order": 2,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "CSS",
    "Phase 8",
    "Project 2",
    "Forms",
    "Authentication UI"
  ],
  "role": "lesson",
  "topicGroup": "Practical CSS Projects",
  "difficulty": "beginner",
  "estimatedMinutes": 28
}
---
## Objective

Create accessible and responsive authentication screens. This project focuses on form layout, fluid spacing, focus management, validation styling, dark-mode readiness and accessible error/status feedback.

## Difficulty

**Beginner**

## Skill Focus

- Semantic forms and accessible labels
- CSS Grid and `place-items` centring
- Fluid sizing with `min()`, `clamp()` and `100dvh`
- Box model, borders, radii and shadows
- `:focus-visible` styling and transitions
- Accessible error, disabled and loading states
- Dark mode with CSS custom properties

## Required Features

- Responsive login card using the supplied HTML and CSS
- Registration form screen
- Password visibility toggle
- Validation messages
- Loading state
- Disabled button state
- Dark mode
- Keyboard-accessible controls and visible focus indicators

Actual password visibility behavior requires JavaScript, and real authentication requires a backend or authentication service. The CSS starter below provides the visual foundation for those features.

## Suggested Folder Structure

```plaintext
auth-ui/
├── login.html
├── register.html
├── style.css
└── js/
    └── auth-ui.js
```

## Preview Goal

The auth page centres a white card over a soft blue-to-violet gradient. The card shows **Welcome back**, a short sign-in prompt, labeled email and password fields, and a full-width **Sign in** button. On small screens the card fills available width with comfortable padding; on larger screens it is capped at 420px.

## HTML

```html
<main class="auth-page">
    <form class="auth-card">
        <h1>Welcome back</h1>
        <p>Sign in to your account.</p>

        <div class="form-group">
            <label for="email">Email</label>
            <input
                id="email"
                type="email"
                autocomplete="email"
                required
            >
        </div>

        <div class="form-group">
            <label for="password">Password</label>
            <input
                id="password"
                type="password"
                autocomplete="current-password"
                required
            >
        </div>

        <button type="submit">Sign in</button>
    </form>
</main>
```

## CSS

```css
* {
    box-sizing: border-box;
}

body {
    margin: 0;
    font-family: Arial, sans-serif;
}

.auth-page {
    min-height: 100dvh;
    display: grid;
    place-items: center;
    padding: 20px;
    background: linear-gradient(135deg, #dbeafe, #ede9fe);
}

.auth-card {
    width: min(100%, 420px);
    padding: clamp(20px, 5vw, 40px);
    background: white;
    border-radius: 20px;
    box-shadow: 0 15px 40px rgb(0 0 0 / 12%);
}

.form-group {
    margin-block: 20px;
}

.form-group label {
    display: block;
    margin-bottom: 8px;
    font-weight: 600;
}

.form-group input {
    width: 100%;
    padding: 14px;
    font: inherit;
    border: 1px solid #64748b;
    border-radius: 8px;
    transition: border-color 200ms ease;
}

.form-group input:focus-visible {
    outline: 3px solid #93c5fd;
    outline-offset: 2px;
}

.auth-card button {
    width: 100%;
    padding: 14px;
    background: #2563eb;
    color: white;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    font: inherit;
    font-weight: 600;
}

.auth-card button:hover {
    background: #1d4ed8;
}
```

## How It Works

- `min-height: 100dvh` fills the dynamic viewport height on mobile and desktop, accounting for mobile browser toolbars better than fixed height values.
- `.auth-page` is a Grid container with `place-items: center`, centring the form both horizontally and vertically.
- `.auth-card` uses `width: min(100%, 420px)` so it never exceeds 420px while staying fluid on small screens.
- `padding: clamp(20px, 5vw, 40px)` adapts card spacing to viewport width.
- Each `.form-group` creates vertical rhythm with `margin-block` and stacks a visible label above a full-width input.
- Inputs use `width: 100%` and `font: inherit` so controls fill the card and match surrounding typography.
- The submit button spans the card width for a clear primary action.
- Focus-visible outlines and hover background transitions provide feedback without layout movement.

## Responsive Behaviour

| Viewport | Expected behaviour |
| --- | --- |
| 320px | Card fills available width minus page padding; inputs and button remain comfortably tappable; no horizontal scroll |
| 480px | Card reaches its 420px maximum width while retaining inner fluid padding |
| Landscape mobile | Centred card scrolls naturally if height is short; form remains usable |
| 200% zoom | Labels and inputs wrap without overlapping; button remains reachable |

## Accessibility Checklist

- [ ] Every input has a visible `<label>` connected with `for` and `id`.
- [ ] Do not rely on placeholders as labels.
- [ ] Use `autocomplete="email"` and `autocomplete="current-password"` (or `new-password` on registration).
- [ ] Style `:focus-visible` clearly on inputs, buttons, toggle controls and links.
- [ ] Provide visible error text with `aria-describedby` and `aria-invalid` on invalid fields, not color alone.
- [ ] Add a status region with `role="status"` for loading and success messages.
- [ ] Keep the disabled button readable and clearly distinguishable; do not remove it from layout.
- [ ] Ensure dark-mode text and input borders meet WCAG AA contrast.
- [ ] Respect `prefers-reduced-motion` for input and button transitions.
- [ ] Give the password visibility toggle an accessible name and `aria-pressed` state.

## Validation Checklist

- [ ] Login card is centred and responsive from 320px upward.
- [ ] Registration screen matches the login design and includes confirm-password handling.
- [ ] Empty and invalid submissions show clear inline error messages.
- [ ] Submitting shows a loading state and disables the submit button until completion.
- [ ] Password visibility toggle updates its label/state and works with keyboard.
- [ ] Dark mode changes background, surface, text, borders and focus ring coherently.
- [ ] Keyboard-only navigation can complete the form without getting trapped.
- [ ] Reduced-motion mode disables non-essential transitions.

## Deliverables

1. `login.html` and `register.html` using the shared accessible form structure.
2. `style.css` expanded with validation, disabled, loading and dark-mode states.
3. `js/auth-ui.js` implementing password visibility toggling, client-side validation messaging and loading-state demo behavior.
4. A short README explaining what is frontend-only and what requires a backend authentication service.

## Extension Challenge

- Add a “Remember me” checkbox and a “Forgot password?” link.
- Add a registration form with name, email, password and confirm password fields.
- Implement a loading spinner inside the button while preserving its label for screen readers.
- Add a theme toggle that persists using `localStorage`.
- Add a show-password button with an icon and `.sr-only` label that switches between “Show password” and “Hide password”.

## Key Points to Remember

- `100dvh` handles dynamic mobile viewport height better than `100vh` in many browsers.
- `min(100%, 420px)` combines fluid width with a maximum size.
- `clamp()` creates fluid padding without media queries.
- Accessible authentication forms need visible labels, autocomplete hints, clear focus styles and error text.
- Disabled and loading states must remain understandable and keyboard-safe.
- Visual validation alone is insufficient: use ARIA attributes and text messages, and never rely on color alone.
- CSS cannot securely authenticate users or reveal passwords; JavaScript handles interactions and a backend handles authentication.
