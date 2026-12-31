---
{
  "schemaVersion": 1,
  "id": "css-phase-5-effects-animations-css-animations-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 19: CSS Animations — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "CSS",
    "Phase 5",
    "Chapter 19",
    "Animations",
    "Keyframes",
    "Loaders"
  ],
  "role": "lesson",
  "topicGroup": "Chapter 19: CSS Animations",
  "difficulty": "intermediate",
  "estimatedMinutes": 22
}
---
CSS animations allow elements to change their styles through multiple stages without requiring JavaScript to update every frame. Unlike transitions, animations can start automatically, repeat indefinitely and contain multiple keyframes.

## 19.1 What is CSS animation?

A CSS animation is a set of `@keyframes` rules that describe how an element's styles change from one state to another over a timeline. The element's `animation-*` properties attach that timeline to the element and control duration, delay, repetition, direction and playback state.

### How animations differ from transitions

- A transition needs a property change, such as hover or a class toggle.
- An animation can begin as soon as the page loads, without any user action.
- An animation can move through as many keyframe stages as needed, not just from one endpoint to another.
- An animation can repeat forever, play in reverse and pause.
- Animations are ideal for loaders, skeleton shimmer, entrance effects, attention cues and decorative motion.

Despite these differences, transitions and animations can be combined. For example, a card can fade in with an animation and then respond to hover with a transition.

## 19.2 @keyframes

`@keyframes` defines the stages of an animation. Each stage is a percentage or the keywords `from` and `to`.

```css
@keyframes moveBox {

    from {
        transform: translateX(0);
    }

    to {
        transform: translateX(200px);
    }

}

.box {
    animation: moveBox 2s ease;
}
```

`from` is equivalent to `0%` and `to` is equivalent to `100%`. The name `moveBox` is case-sensitive and connects the keyframes rule to `animation-name` or the animation shorthand.

Multiple stages:

```css
@keyframes changeColor {

    0% {
        background: red;
    }

    50% {
        background: blue;
    }

    100% {
        background: green;
    }

}
```

Any percentage between `0%` and `100%` is valid. If a keyframe omits a property, the browser uses the element's underlying value for that property at that stage. Multiple keyframes can be combined in one selector, such as `0%, 100% { ... }`, to make a looping motion start and end in the same state.

## 19.3 Animation properties

| Property | Purpose |
| --- | --- |
| `animation-name` | Keyframe animation name |
| `animation-duration` | Duration of one cycle |
| `animation-delay` | Waiting time before starting |
| `animation-iteration-count` | Number of repetitions |
| `animation-direction` | Playback direction |
| `animation-fill-mode` | Styles outside active playback |
| `animation-timing-function` | Progress speed |
| `animation-play-state` | Running or paused |

### animation-name

```css
animation-name: moveBox;
```

The name must match an `@keyframes` rule. `none` removes an animation and is the initial value.

### animation-duration

```css
animation-duration: 2s;
```

This is the length of one animation cycle. If no duration is specified, the initial value is `0s` and the animation does not visibly progress. Multiple animations can have separate durations in a comma-separated list.

### animation-delay

```css
animation-delay: 500ms;
```

The animation waits before starting. Negative delays start the animation partway through its cycle, which is useful for synchronizing repeated effects.

### animation-iteration-count

```css
animation-iteration-count: 3;
```

Runs the animation three times. For continuous repetition:

```css
animation-iteration-count: infinite;
```

Fractional values are allowed; for example, `2.5` plays two and a half cycles.

### animation-direction

| Value | Behavior |
| --- | --- |
| `normal` | Forward |
| `reverse` | Backward |
| `alternate` | Forward, then backward |
| `alternate-reverse` | Backward, then forward |

With `alternate`, odd cycles run forward and even cycles run backward. Using an even iteration count with `alternate` returns the element to its starting visual state.

### animation-fill-mode

| Value | Behavior |
| --- | --- |
| `none` | No animation styles outside active playback |
| `forwards` | Retains final relevant keyframe styles |
| `backwards` | Applies initial relevant keyframe during delay |
| `both` | Combines forwards and backwards |

`fill-mode` matters with delays and with animations that stop after a finite iteration count. `forwards` keeps the ending state; `backwards` applies the first keyframe during the delay. `both` does both.

### animation-timing-function

This controls how progress advances between keyframes. Like transitions, it accepts `linear`, `ease`, `ease-in`, `ease-out`, `ease-in-out`, `cubic-bezier()` and `steps()`. A timing function can also be placed inside a keyframe block to control only the segment that begins at that keyframe.

### animation-play-state

```css
.box {
    animation-play-state: running;
}

.box:hover {
    animation-play-state: paused;
}
```

Play state lets an animation pause and resume without restarting. Only `running` and `paused` are valid. Pausing on hover can help users inspect moving content, but avoid hiding critical information behind hover-only controls.

## 19.4 Animation shorthand

```css
.box {
    animation: moveBox 2s ease-in-out 0s infinite alternate;
}
```

This order maps to: name, duration, timing function, delay, iteration count and direction.

Equivalent to:

```css
.box {
    animation-name: moveBox;
    animation-duration: 2s;
    animation-timing-function: ease-in-out;
    animation-delay: 0s;
    animation-iteration-count: infinite;
    animation-direction: alternate;
}
```

In the shorthand, the first time value is duration and the second time value is delay. A bare number is normally interpreted as iteration count, while direction keywords such as `alternate` set playback direction. Because shorthand syntax can be confusing, explicit longhands are often clearer for complex animations.

## 19.5 Common CSS animation examples

### Fade-in animation

```css
@keyframes fadeIn {
    from {
        opacity: 0;
    }

    to {
        opacity: 1;
    }
}

.card {
    animation: fadeIn 600ms ease both;
}
```

### Slide-up animation

```css
@keyframes slideUp {
    from {
        opacity: 0;
        transform: translateY(30px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.card {
    animation: slideUp 500ms ease-out both;
}
```

### Pulse animation

```css
@keyframes pulse {
    0%, 100% {
        transform: scale(1);
    }

    50% {
        transform: scale(1.1);
    }
}

.icon {
    animation: pulse 1.5s ease-in-out infinite;
}
```

### Bounce animation

```css
@keyframes bounce {
    0%, 100% {
        transform: translateY(0);
    }

    50% {
        transform: translateY(-20px);
    }
}

.ball {
    animation: bounce 1s ease-in-out infinite;
}
```

### Interactive animation playground

The supplied playground allows you to select:

- **Animation type:** `bounce`
- **Duration:** `1.5s`
- **Action:** Pause animation

It previews the selected keyframe animation and lets you compare how duration and play state change the experience. In a real interface, keep looping animations subtle and provide a way to pause or disable them.

## 19.6 Loading animations

### Spinner

```html
<div class="loader" role="status">
    <span class="sr-only">Loading...</span>
</div>
```

```css
.loader {
    width: 48px;
    height: 48px;
    border: 5px solid #e2e8f0;
    border-top-color: #2563eb;
    border-radius: 50%;
    animation: spin 1s linear infinite;
}

@keyframes spin {
    to {
        transform: rotate(360deg);
    }
}
```

The circular border is mostly light grey, with one blue edge. Rotating the element continuously makes the blue edge appear to chase around the circle. `role="status"` plus visually hidden text provides a status announcement to assistive technologies.

Use an `.sr-only` utility if the text is not already defined elsewhere:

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

### Skeleton loading

```css
.skeleton {
    height: 20px;
    border-radius: 6px;

    background: linear-gradient(
        90deg,
        #e2e8f0 25%,
        #f8fafc 50%,
        #e2e8f0 75%
    );

    background-size: 200% 100%;
    animation: shimmer 1.5s linear infinite;
}

@keyframes shimmer {
    to {
        background-position: -200% 0;
    }
}
```

The gradient is twice as wide as the skeleton element. Moving `background-position` from `0` to `-200%` sweeps the lighter highlight across the placeholder, creating a shimmer. Skeleton loaders should resemble the final content's dimensions so the layout does not jump when data replaces them.

### Accessibility for loading states

- Announce loading status with `role="status"` or `aria-live="polite"` where appropriate.
- Do not rely on an animation alone to communicate errors or completion.
- Reduce or remove indefinite spinning and shimmer when reduced motion is preferred.
- Keep spinner size and contrast clear on both light and dark surfaces.

## 19.7 Transition vs Animation

| Feature | Transition | Animation |
| --- | --- | --- |
| Trigger | Property change | Can start automatically |
| Keyframes | Not required | Required |
| Multiple stages | Limited | Supported |
| Repetition | No built-in repeat count | Supported |
| Infinite playback | No | Yes |
| Common use | Hover and focus | Loaders and entrance effects |

### Working principle

When an animation is applied, the browser samples the keyframe timeline at the current time, uses the timing function to adjust progress and applies the interpolated values. The animation runs on the browser's rendering pipeline. Animating `transform` and `opacity` is often smoother than animating layout properties such as `width`, `height` or `top`.

### Practical applications

- Loading spinners and skeleton placeholders.
- Page and card entrance effects.
- Empty-state illustrations that gently float or pulse.
- Progress indicators and status cues.
- Success confirmation badges and subtle attention highlights.
- Decorative hero motion when reduced-motion users receive a static fallback.

## Mini-Project: Accessible Loading & Entrance Card

Build a course card that fades and slides in once, then shows a skeleton loading state and a spinner while data would be fetched.

### Requirements

- A one-time entrance animation using `both`.
- A spinner with `role="status"` and screen-reader text.
- Two skeleton lines using a shimmer animation.
- A pause-on-hover option for the loading demo.
- Reduced-motion media query that disables shimmer, spin and entrance transforms while keeping content visible.

### HTML

```html
<article class="lesson-card">
    <p class="eyebrow">CSS Animations</p>
    <h2>Loading states that feel alive</h2>
    <p>Animations should explain change, not distract from learning.</p>

    <div class="loading-demo" aria-label="Loading example">
        <div class="loader" role="status">
            <span class="sr-only">Loading lesson preview...</span>
        </div>

        <div class="skeleton-group" aria-hidden="true">
            <div class="skeleton"></div>
            <div class="skeleton skeleton--short"></div>
        </div>
    </div>
</article>
```

### CSS

```css
* {
    box-sizing: border-box;
}

body {
    margin: 0;
    min-height: 100vh;
    display: grid;
    place-items: center;
    padding: 24px;
    font-family: Arial, sans-serif;
    background: #f8fafc;
    color: #0f172a;
}

.lesson-card {
    width: min(100%, 520px);
    padding: clamp(20px, 5vw, 36px);
    background: white;
    border: 1px solid #e2e8f0;
    border-radius: 20px;
    box-shadow: 0 16px 40px rgb(15 23 42 / 10%);
    animation: slideUp 500ms ease-out both;
}

.eyebrow {
    margin: 0 0 8px;
    color: #2563eb;
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
}

.lesson-card h2 {
    margin: 0 0 8px;
    font-size: clamp(1.5rem, 4vw, 2.2rem);
}

.lesson-card > p:not(.eyebrow) {
    margin: 0;
    color: #475569;
    line-height: 1.6;
}

.loading-demo {
    display: flex;
    align-items: center;
    gap: 20px;
    margin-top: 28px;
    padding: 20px;
    background: #f8fafc;
    border-radius: 14px;
}

.loading-demo:hover .loader,
.loading-demo:hover .skeleton {
    animation-play-state: paused;
}

.loader {
    flex: 0 0 auto;
    width: 48px;
    height: 48px;
    border: 5px solid #e2e8f0;
    border-top-color: #2563eb;
    border-radius: 50%;
    animation: spin 1s linear infinite;
}

.skeleton-group {
    flex: 1;
    display: grid;
    gap: 10px;
}

.skeleton {
    height: 20px;
    border-radius: 6px;
    background: linear-gradient(
        90deg,
        #e2e8f0 25%,
        #f8fafc 50%,
        #e2e8f0 75%
    );
    background-size: 200% 100%;
    animation: shimmer 1.5s linear infinite;
}

.skeleton--short {
    width: 65%;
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

@keyframes spin {
    to {
        transform: rotate(360deg);
    }
}

@keyframes shimmer {
    to {
        background-position: -200% 0;
    }
}

@keyframes slideUp {
    from {
        opacity: 0;
        transform: translateY(24px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@media (prefers-reduced-motion: reduce) {
    .lesson-card,
    .loader,
    .skeleton {
        animation: none;
    }
}
```

### Acceptance checklist

- [ ] The card fades and slides in once on load.
- [ ] The spinner rotates smoothly and has accessible status text.
- [ ] The skeleton shimmer moves across both placeholder lines.
- [ ] Hovering the demo pauses spinner and skeleton motion.
- [ ] Reduced-motion mode removes all animation while keeping all content visible.
- [ ] No element triggers layout jumps during the entrance animation.

## Key Points to Remember

- `@keyframes` defines named animation stages using `from`/`to` or percentages.
- `animation-name` must match a keyframes name; `animation-duration` is required for visible playback.
- Use `animation-delay`, `animation-iteration-count`, `animation-direction`, `animation-fill-mode`, `animation-timing-function` and `animation-play-state` to control playback.
- Infinite animations use `animation-iteration-count: infinite`.
- `animation-fill-mode: both` is useful for entrance animations with delays.
- `animation-play-state: paused` lets an animation stop without restarting.
- Spinners and skeleton loaders should be accessible and should respect reduced motion.
- Animate `transform` and `opacity` for smooth results; avoid layout-heavy properties when possible.
- Transitions need a state change; animations can start automatically and repeat.
- Never rely on animation alone to convey important information.

## Common Mistakes

| Mistake | Correction |
| --- | --- |
| Forgetting `animation-duration` | Set a duration such as `500ms` or `2s`; the default `0s` produces no visible motion |
| Misspelling the keyframes name | Match `animation-name` exactly to the `@keyframes` identifier |
| Using `infinite` for attention-grabbing content | Reserve infinite motion for loaders or subtle status cues and provide pause/reduced-motion support |
| Putting a layout property like `width` in a looping animation | Prefer `transform` and `opacity` to reduce layout and paint work |
| Forgetting delay and fill-mode interaction | Use `backwards`/`both` so the first keyframe applies during the delay |
| Confusing duration and delay in shorthand | First time value is duration; second time value is delay |
| Keeping a spinner animated under reduced motion | Disable it in `@media (prefers-reduced-motion: reduce)` and keep an accessible status message |
| Using an animated spinner without text | Add `role="status"` and visually hidden loading text |
| Animating elements that are `display: none` and expecting a transition on appearance | Apply the animation after the element becomes rendered, or coordinate with the display change |

## Practice Tasks

1. Create a `@keyframes` animation that moves a box 200px to the right in 2 seconds.
2. Build a three-stage colour animation with `0%`, `50%` and `100%`.
3. Compare `normal`, `reverse`, `alternate` and `alternate-reverse` on a bouncing ball.
4. Demonstrate the difference between `none`, `forwards`, `backwards` and `both` on a delayed fade-in.
5. Write the animation shorthand and its equivalent longhands for `moveBox 2s ease-in-out 0s infinite alternate`.
6. Create fade-in and slide-up entrance animations for a card.
7. Build pulse and bounce animations with `transform: scale()` and `translateY()`.
8. Build a spinner with `role="status"` and an `.sr-only` text label.
9. Build a skeleton shimmer and pause it on hover.
10. Complete the Accessible Loading & Entrance Card mini project with reduced-motion support.

## Interview Questions

**1. What is a CSS animation?**  
A CSS animation uses `@keyframes` and `animation-*` properties to change styles through defined stages over time, optionally repeating or running automatically.

**2. What is `@keyframes`?**  
A rule that defines an animation's named stages, using `from`/`to` or percentage offsets, and the styles applied at each stage.

**3. What is the difference between a transition and an animation?**  
Transitions animate a property change from one value to another and require a trigger. Animations use keyframes, can have multiple stages, can start automatically and can repeat indefinitely.

**4. What is the difference between `animation-delay` and `animation-duration`?**  
Delay is how long the browser waits before starting; duration is the length of one animation cycle.

**5. What does `animation-iteration-count: infinite` do?**  
It repeats the animation indefinitely until the animation is removed or paused.

**6. Explain `animation-fill-mode`.**  
It controls styles outside the active animation period: `forwards` keeps the last keyframe, `backwards` applies the first keyframe during the delay, `both` does both and `none` applies neither.

**7. What does `animation-direction: alternate` do?**  
It plays the first cycle forward, the next backward and continues alternating, which creates smooth looping motion without a jump.

**8. How does `animation-play-state` work?**  
It sets an animation to `running` or `paused`, letting you pause and resume playback without restarting it.

**9. How do you write the animation shorthand for `moveBox` with a 2s duration, `ease-in-out`, 0s delay, infinite repetition and alternate direction?**  
`animation: moveBox 2s ease-in-out 0s infinite alternate;`.

**10. How do you make loading animations accessible?**  
Provide a text status such as `role="status"` with screen-reader-only text, avoid relying on motion alone, allow pausing where useful and disable non-essential animation under `prefers-reduced-motion: reduce`.

## Quick Revision Checklist

- [ ] I can write an `@keyframes` rule with `from`/`to` and percentage stages.
- [ ] I can use all eight animation properties and the shorthand.
- [ ] I understand the difference between duration and delay.
- [ ] I can control repetition, direction, fill mode and play state.
- [ ] I can create fade-in, slide-up, pulse and bounce animations.
- [ ] I can build an accessible spinner and skeleton loader.
- [ ] I can compare transitions and animations and choose the right one.
- [ ] I can apply `prefers-reduced-motion` to animations.
- [ ] I completed the Accessible Loading & Entrance Card mini project.
