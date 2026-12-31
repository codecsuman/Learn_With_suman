---
{
  "schemaVersion": 1,
  "id": "css-phase-5-effects-animations-css-transitions-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 17: CSS Transitions — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "CSS",
    "Phase 5",
    "Chapter 17",
    "Transitions",
    "Hover Effects"
  ],
  "role": "lesson",
  "topicGroup": "Chapter 17: CSS Transitions",
  "difficulty": "intermediate",
  "estimatedMinutes": 18
}
---
CSS transitions allow an element to change smoothly from one property value to another over a specified duration. Instead of jumping immediately to the new value, the browser generates intermediate values and paints each step, creating a smooth visual effect.

## 17.1 What is a CSS transition?

A transition connects an initial property value to a changed property value over time.

**Without transition:**

```css
button {
    background-color: blue;
}

button:hover {
    background-color: green;
}
```

When the pointer enters the button, the background changes instantly from blue to green.

**With transition:**

```css
button {
    background-color: blue;
    transition: background-color 0.5s ease;
}

button:hover {
    background-color: green;
}
```

Now the background colour moves smoothly from blue to green over half a second. When the pointer leaves, the browser transitions back to blue using the transition declared on the base state.

### Visual demonstration

Imagine a button that starts blue. On hover, its background blends through intermediate blue-green values for 0.5 seconds before reaching green. On mouse leave, it blends back to blue over the same duration. The change is gradual because the browser interpolates the colour values between the two endpoint styles.

### How transitions work

1. The element has a normal state and a changed state, such as `:hover`, `:focus-visible`, a class change or a media query change.
2. The property being changed must be animatable, such as `background-color`, `transform`, `opacity`, `width` or `box-shadow`.
3. The transition properties define which property changes, how long the change takes, how progress is timed and whether there is a delay.
4. During the transition the browser calculates intermediate computed values and repaints the element.

### Practical applications

Use transitions for hover feedback, focus and active states, button presses, navigation underlines, card lifts, colour theme feedback, dropdown fades and other small state changes. Transitions are ideal when a user interaction changes an existing state.

## 17.2 transition-property

`transition-property` specifies which CSS properties should transition.

```css
.box {
    transition-property: background-color;
}
```

Multiple properties:

```css
.box {
    transition-property: background-color, transform, opacity;
}
```

All transitionable properties:

```css
.box {
    transition-property: all;
}
```

Using `all` can unintentionally animate layout properties or future changes. In professional projects, specify the exact properties instead of using `all` unnecessarily.

If a property is not listed, it changes immediately even if a duration is set. The default value of `transition-property` is `all`, but relying on that default is usually less predictable than naming the properties you intend to animate.

## 17.3 transition-duration

`transition-duration` specifies how long the transition takes to complete.

```css
.box {
    transition-duration: 0.5s;
}
```

| Value | Duration |
| --- | --- |
| `100ms` | 0.1 seconds |
| `300ms` | 0.3 seconds |
| `500ms` | 0.5 seconds |
| `1s` | 1 second |
| `2s` | 2 seconds |

Typical UI transition durations range from 150ms to 300ms. Small hover feedback should feel quick, while larger entrance or emphasis effects may use 400ms to 600ms. A duration of `0s` means no transition happens.

A duration applies to each property. When using the shorthand, each property can receive its own duration in a comma-separated list.

## 17.4 transition-timing-function

`transition-timing-function` determines how the transition progresses over time.

| Value | Behavior |
| --- | --- |
| `linear` | Constant speed |
| `ease` | Slow start, faster middle, slow end |
| `ease-in` | Slow start |
| `ease-out` | Slow end |
| `ease-in-out` | Slow start and end |
| `cubic-bezier()` | Custom speed curve |
| `steps()` | Discrete steps |

Illustrative timing curves have time on the horizontal axis and animation progress on the vertical axis. A `linear` curve is a straight diagonal line. `ease-in` begins flat and becomes steeper, `ease-out` begins steep and flattens near the end, and `ease-in-out` has an S-like shape. `steps(4, end)` jumps through four discrete stages instead of blending continuously.

Custom timing function:

```css
.card {
    transition-timing-function: cubic-bezier(0.22, 1, 0.36, 1);
}
```

The four numbers in `cubic-bezier(x1, y1, x2, y2)` define two control points of the curve. Values such as `(0.22, 1, 0.36, 1)` create a fast start that settles gently near the end, often used for smooth interface motion. Test custom curves with keyboard users in mind and keep motion subtle.

## 17.5 transition-delay

`transition-delay` specifies how long the browser waits before starting the transition.

```css
.box {
    transition-delay: 200ms;
}
```

If the duration is 500ms and the delay is 200ms, the transition finishes 700ms after the property changes: 200ms waiting plus 500ms animating. Delays can create staggered effects, but long delays make hover interactions feel unresponsive. Negative delays are allowed and start the transition partway through its timeline.

## 17.6 Transition shorthand

**Syntax:**

```css
transition: property duration timing-function delay;
```

Example:

```css
button {
    transition: background-color 300ms ease 100ms;
}
```

Multiple transitions:

```css
.card {
    transition:
        transform 250ms ease,
        box-shadow 300ms ease,
        background-color 200ms linear;
}
```

The shorthand resets omitted transition sub-properties. If a shorthand later overrides an earlier longhand, the omitted values return to their initial defaults. Use either consistent shorthand or consistent longhand declarations in a rule.

### Equivalent longhand example

```css
button {
    transition-property: background-color;
    transition-duration: 300ms;
    transition-timing-function: ease;
    transition-delay: 100ms;
}
```

## 17.7 Interactive transition playground

The supplied playground lets you adjust:

- **Duration:** 500ms
- **Delay:** 0ms
- **Timing function:** `ease`
- **Action:** Run transition

The generated rule is:

```css
transition: left 500ms ease 0ms;
```

When the button is pressed, an element moves from its starting `left` position to its ending `left` position over 500ms with an `ease` curve and no delay. Changing the controls rewrites the generated CSS. In production, animating `transform: translateX()` is typically smoother than animating `left`, because moving with transforms can often be handled by compositing rather than layout.

## 17.8 Professional button hover effects

```css
.button {
    padding: 12px 24px;
    background: #2563eb;
    color: white;
    border: none;
    border-radius: 8px;
    cursor: pointer;

    transition:
        transform 200ms ease,
        background-color 200ms ease,
        box-shadow 200ms ease;
}

.button:hover {
    background: #1d4ed8;
    transform: translateY(-3px);
    box-shadow: 0 8px 20px rgb(37 99 235 / 30%);
}

.button:active {
    transform: scale(0.97);
}

.button:focus-visible {
    outline: 3px solid #60a5fa;
    outline-offset: 4px;
}
```

This button combines colour, lift and shadow on hover, a pressed scale on active and a clear keyboard focus ring. Only the three intended properties are listed in the transition.

### Important differences and accessibility

| Concept | Transition | Immediate change |
| --- | --- | --- |
| Intermediate values | Generated over time | None |
| Trigger | A property value changes | Any property change |
| Direction | Can reverse automatically when the triggering state ends | No animation |

| Transition | Animation |
| --- | --- |
| Requires a property state change | Can start automatically on page load |
| Interpolates between two endpoint values | Supports multiple `@keyframes` stages |
| No built-in iteration count | Supports repetition, direction and play state |
| Typically used for hover, focus and state feedback | Typically used for loaders, entrances and continuous motion |

Not every property can transition. Discrete properties may jump instead of interpolating. Users who prefer reduced motion should be respected:

```css
@media (prefers-reduced-motion: reduce) {
    .button,
    .card {
        transition: none;
    }
}
```

Transitions are decorative enhancements: content and functionality must remain usable when transitions are disabled.

## Mini-Project: Motion-Safe Interactive Button Set

Build a primary, secondary and icon button set that uses transitions for hover, active and focus states.

### Requirements

- A primary button using colour, lift and shadow.
- A secondary outline button that fills on hover.
- An icon-only button with an accessible label.
- Visible `:focus-visible` styling on every button.
- Transitions limited to `background-color`, `color`, `transform` and `box-shadow`.
- A reduced-motion media query that removes non-essential motion.

### HTML

```html
<div class="button-row">
    <button class="button button--primary" type="button">
        Start Course
    </button>

    <button class="button button--secondary" type="button">
        View Syllabus
    </button>

    <button class="button button--icon" type="button" aria-label="Bookmark course">
        ★
    </button>
</div>
```

### CSS

```css
.button-row {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    padding: 24px;
}

.button {
    padding: 12px 24px;
    border: 2px solid #2563eb;
    border-radius: 8px;
    font: inherit;
    font-weight: 600;
    cursor: pointer;
    transition:
        transform 180ms ease,
        background-color 180ms ease,
        color 180ms ease,
        box-shadow 180ms ease;
}

.button:hover {
    transform: translateY(-2px);
}

.button:active {
    transform: scale(0.97);
}

.button:focus-visible {
    outline: 3px solid #60a5fa;
    outline-offset: 4px;
}

.button--primary {
    background: #2563eb;
    color: white;
}

.button--primary:hover {
    background: #1d4ed8;
    box-shadow: 0 8px 20px rgb(37 99 235 / 30%);
}

.button--secondary {
    background: transparent;
    color: #1d4ed8;
}

.button--secondary:hover {
    background: #dbeafe;
}

.button--icon {
    width: 46px;
    height: 46px;
    padding: 0;
    background: #0f172a;
    color: white;
    border-color: #0f172a;
}

@media (prefers-reduced-motion: reduce) {
    .button {
        transition: none;
    }

    .button:hover,
    .button:active {
        transform: none;
    }
}
```

### Acceptance checklist

- [ ] Hovering each button produces a smooth, brief transition.
- [ ] Pressing a button shows clear active feedback.
- [ ] Tabbing through the buttons shows a visible focus outline.
- [ ] The icon button has an accessible name.
- [ ] Reduced-motion mode removes motion while keeping hover colour changes.
- [ ] No layout shifts occur when hover styles are applied.

## Key Points to Remember

- Transitions animate between an existing value and a changed value over time.
- `transition-property` selects the properties; prefer explicit names over `all`.
- `transition-duration` controls the transition length; UI feedback often uses 150ms–300ms.
- `transition-timing-function` controls acceleration through `ease`, `linear`, `ease-in`, `ease-out`, `ease-in-out`, `cubic-bezier()` or `steps()`.
- `transition-delay` waits before starting; total finish time is delay plus duration.
- Shorthand syntax is `transition: property duration timing-function delay;`.
- Multiple transitions are separated by commas and applied per property.
- The transition declared on the base rule usually controls the return transition.
- Only animatable properties transition smoothly; use `transform` rather than `left` for movement when possible.
- Respect `prefers-reduced-motion` and never hide essential information behind motion.

## Common Mistakes

| Mistake | Correction |
| --- | --- |
| Putting the transition only inside `:hover` | Put the transition on the base rule so both hover and return animate predictably |
| Using `transition: all` in a large project | List only the properties that should animate |
| Animating `left` or `top` for frequent motion | Use `transform: translate()` or `translateX()` for smoother rendering |
| Forgetting units on duration or delay | Write `300ms` or `0.3s`; bare `300` is invalid |
| Expecting a transition on a property whose value did not change | A transition requires an actual computed value change between states |
| Using long delays on hover feedback | Keep hover delays short or zero so controls feel responsive |
| Overriding a shorthand with a longhand and unintentionally resetting other values | Keep shorthand and longhand ordering consistent |
| Removing hover-only feedback without a keyboard alternative | Use `:focus-visible` and ensure visible focus states |
| Ignoring reduced-motion preferences | Disable non-essential transitions in `@media (prefers-reduced-motion: reduce)` |

## Practice Tasks

1. Build a link whose underline or colour transitions over 200ms.
2. Compare `linear`, `ease`, `ease-in`, `ease-out` and `ease-in-out` on identical moving boxes.
3. Create a card that lifts 4px and gains a shadow on hover using explicit transitioned properties.
4. Add a 100ms delay to a secondary action and observe whether it still feels responsive.
5. Rewrite a shorthand transition as four longhands and verify the result is identical.
6. Animate a button's background, transform and box shadow with different durations.
7. Reproduce the interactive playground rule and change `transition-property` from `left` to `transform`.
8. Add `prefers-reduced-motion` support to an existing hover component.
9. Test a focus-visible ring with keyboard navigation at a narrow viewport.
10. Complete the Motion-Safe Interactive Button Set mini project.

## Interview Questions

**1. What is a CSS transition?**  
A CSS transition smoothly interpolates an animatable property from its current value to a new value over a specified duration when that property changes.

**2. What is the difference between `transition-property` and `transition-duration`?**  
`transition-property` selects which properties animate; `transition-duration` sets how long each transition takes.

**3. Why is `transition-property: all` often discouraged?**  
It can animate unintended properties, including layout-affecting changes or future edits, causing unpredictable motion and unnecessary rendering work.

**4. What does `transition-timing-function: ease-out` do?**  
It starts quickly and slows down near the end, making an element feel as though it settles into place.

**5. What is the difference between `transition-delay` and `transition-duration`?**  
Delay is the wait before the transition begins; duration is how long the animation itself runs. A 500ms duration with 200ms delay finishes after 700ms.

**6. Write the transition shorthand syntax.**  
`transition: property duration timing-function delay;`, for example `transition: transform 250ms ease 0ms;`.

**7. How do you animate two properties with different durations?**  
Use comma-separated transitions, such as `transition: transform 200ms ease, box-shadow 300ms ease;`.

**8. Where should a transition be declared for a hover effect?**  
Usually on the base element so the return transition uses the same timing. A transition on the hover state alone may make the return instantaneous.

**9. Why is `transform` often preferred over `left` for motion?**  
Changing `left` can trigger layout calculations, while transforms can often be composited and avoid reflow, producing smoother motion.

**10. How do you support users who prefer reduced motion?**  
Use `@media (prefers-reduced-motion: reduce)` to remove or shorten non-essential transitions and replace movement with static or low-motion feedback.

## Quick Revision Checklist

- [ ] I can explain how a transition differs from an instant property change.
- [ ] I can use `transition-property`, `transition-duration`, `transition-timing-function` and `transition-delay`.
- [ ] I can write the transition shorthand for one and multiple properties.
- [ ] I can choose sensible durations and easing for UI feedback.
- [ ] I can build accessible hover, active and focus-visible button states.
- [ ] I can compare `left` and `transform` for motion performance.
- [ ] I can describe how a transition reacts when the triggering state ends.
- [ ] I can add reduced-motion support to my transitions.
- [ ] I completed the Motion-Safe Interactive Button Set mini project.
