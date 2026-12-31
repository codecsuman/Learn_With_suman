---
{
  "schemaVersion": 1,
  "id": "css-phase-8-projects-practical-css-projects-project-5-food-delivery-website-ui",
  "slug": "project-5-food-delivery-website-ui",
  "title": "Project 5: Food Delivery Website UI",
  "order": 5,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "CSS",
    "Phase 8",
    "Project 5",
    "Food Delivery",
    "Animations",
    "Responsive Design"
  ],
  "role": "lesson",
  "topicGroup": "Practical CSS Projects",
  "difficulty": "advanced",
  "estimatedMinutes": 45
}
---
## Objective

Create a complete responsive food ordering frontend with modern visual effects. This capstone project combines variables, Grid, Flexbox, responsive images, keyframe animation, hover transitions, accessibility and reduced-motion support.

## Difficulty

**Advanced**

## Skill Focus

- Responsive two-column hero with CSS Grid
- Fluid typography and spacing with `clamp()`
- CSS custom properties and theme tokens
- Auto-fitting food card grid
- Image aspect ratio, `object-fit` and hover zoom
- Keyframe animation with `prefers-reduced-motion`
- Accessible buttons, headings and interactive states
- Preparing a frontend shell for cart and filtering logic

## Main Features

- Responsive navigation and hero section
- Food category filters
- Responsive menu cards
- Product image hover effects
- Shopping cart drawer
- Loading skeletons
- Mobile-friendly checkout
- Light and dark themes
- Accessible forms and controls

The supplied HTML and CSS below build the hero and food card foundation. Add navigation, category filters, cart drawer behavior, skeleton states, checkout flow, theme switching and accessible form controls as you complete the full project.

## Suggested Folder Structure

```plaintext
food-delivery/
├── index.html
├── style.css
├── js/
│   ├── menu.js
│   └── cart.js
└── assets/
    └── images/
        ├── pizza.jpg
        ├── burger.jpg
        └── pasta.jpg
```

## Preview Goal

A warm orange-and-cream landing page shows the **FoodExpress** brand, navigation for Menu and Offers, and a hero with the eyebrow “FRESH & DELICIOUS”, the headline “Your favorite food, delivered.”, supporting text “Explore delicious meals.” and an **Explore Menu** button. The hero image floats gently beside the text on desktop. Below, the **Popular dishes** section shows food cards for Pizza (₹299), Burger (₹149) and Pasta (₹199), each with an image, price and Add to Cart button.

## HTML

```html
<section class="hero">
    <div class="hero-content">
        <p>Fresh & Delicious</p>
        <h1>Your favorite food, delivered.</h1>
        <a href="#menu" class="button">Explore Menu</a>
    </div>

    <img src="pizza.jpg" alt="Freshly prepared pizza">
</section>

<section id="menu" class="menu">
    <h2>Popular dishes</h2>

    <div class="food-grid">

        <article class="food-card">
            <div class="image-wrapper">
                <img src="pizza.jpg" alt="Pizza">
            </div>

            <div class="food-content">
                <h3>Pizza</h3>

                <div class="food-footer">
                    <strong>₹299</strong>
                    <button>Add to Cart</button>
                </div>
            </div>
        </article>

        <!-- Additional food cards -->

    </div>
</section>
```

## CSS

```css
:root {
    --primary: #ea580c;
    --primary-hover: #c2410c;
    --surface: #ffffff;
    --bg: #fff7ed;
    --text: #431407;
    --radius: 16px;
}

* {
    box-sizing: border-box;
}

body {
    margin: 0;
    font-family: Arial, sans-serif;
    color: var(--text);
    background: var(--surface);
}

.hero {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-items: center;
    gap: 30px;
    padding: clamp(24px, 6vw, 80px);
    background: var(--bg);
}

.hero h1 {
    font-size: clamp(2rem, 6vw, 4.5rem);
    line-height: 1.1;
}

.hero img {
    width: 100%;
    max-width: 450px;
    justify-self: center;
    border-radius: 50%;
    aspect-ratio: 1;
    object-fit: cover;
    animation: float 4s ease-in-out infinite;
}

@keyframes float {
    0%, 100% {
        transform: translateY(0);
    }

    50% {
        transform: translateY(-12px);
    }
}

.button {
    display: inline-block;
    padding: 14px 24px;
    color: white;
    background: var(--primary);
    border-radius: 10px;
    text-decoration: none;
}

.menu {
    width: min(92%, 1200px);
    margin: 50px auto;
}

.food-grid {
    display: grid;
    grid-template-columns:
        repeat(auto-fit, minmax(min(100%, 240px), 1fr));
    gap: 24px;
}

.food-card {
    overflow: hidden;
    background: var(--surface);
    border: 1px solid #fed7aa;
    border-radius: var(--radius);
    transition:
        transform 250ms ease,
        box-shadow 250ms ease;
}

.food-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 12px 30px rgb(0 0 0 / 10%);
}

.image-wrapper {
    overflow: hidden;
}

.food-card img {
    display: block;
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: cover;
    transition: transform 300ms ease;
}

.food-card:hover img {
    transform: scale(1.08);
}

.food-content {
    padding: 20px;
}

.food-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 12px;
}

.food-footer button {
    padding: 10px 16px;
    background: var(--primary);
    color: white;
    border: none;
    border-radius: 8px;
    cursor: pointer;
}

.food-footer button:hover {
    background: var(--primary-hover);
}

@media (min-width: 768px) {
    .hero {
        grid-template-columns: 1fr 1fr;
    }
}

@media (prefers-reduced-motion: reduce) {
    .hero img {
        animation: none;
    }

    .food-card,
    .food-card img {
        transition: none;
    }
}
```

## How It Works

- Theme tokens on `:root` define the orange primary action colour, hover colour, cream background, dark text and shared radius.
- The hero is mobile-first: one `minmax(0, 1fr)` column stacks text above the image. At 768px it becomes two equal columns with vertically centred content.
- Hero padding uses `clamp(24px, 6vw, 80px)` to scale spacing smoothly between phone and desktop.
- The headline uses `clamp(2rem, 6vw, 4.5rem)` for fluid typography and a tight 1.1 line height.
- The circular hero image is capped at 450px, centred with `justify-self: center`, and keeps a 1:1 aspect ratio with `object-fit: cover`.
- A `float` keyframe animation gently lifts the image 12px up and down over four seconds, creating a continuous floating effect.
- The menu is constrained by `min(92%, 1200px)` and centred with `margin: 50px auto`.
- The food grid uses `repeat(auto-fit, minmax(min(100%, 240px), 1fr))` to stack on phones and spread into columns as space grows.
- Food cards clip overflow, lift on hover with `transform` and add a shadow. The image zooms to 1.08 inside its clipped wrapper.
- The footer of each card uses Flexbox with wrapping and space-between so price and Add to Cart stay aligned even when narrow.
- Reduced-motion mode disables the floating animation and hover transitions while preserving all content and layout.

## Responsive Behaviour

| Viewport | Expected behaviour |
| --- | --- |
| 320px | Hero stacks text above image; button wraps comfortably; food cards form one column; price/button wrap if needed; no page overflow |
| 600px | Food cards flow into two columns as space allows |
| 768px and above | Hero becomes two equal columns; image sits beside text |
| 1024px and above | Menu grid expands to three or four cards per row depending on width |
| Reduced motion | Floating hero image and card/image hover motion are disabled |

## Accessibility Checklist

- [ ] Use semantic landmarks and a logical heading hierarchy (`h1` in hero, `h2` for menu, `h3` per dish).
- [ ] Give every food image meaningful `alt` text naming the dish.
- [ ] Ensure the **Explore Menu** link and every Add to Cart button have visible `:focus-visible` states.
- [ ] Add an accessible name to icon-only controls such as cart and close-drawer buttons.
- [ ] Announce cart count and cart updates through an `aria-live` status region.
- [ ] Do not rely on hover-only image zoom to convey information.
- [ ] Provide real light and dark themes with tested contrast, not just an inverted palette.
- [ ] Respect `prefers-reduced-motion` for floating, hover transforms and transitions.
- [ ] Make the cart drawer a focus-managed dialog, closeable with Escape and returning focus to its trigger.
- [ ] For checkout forms, use visible labels, `autocomplete`, error text, disabled/loading states and large touch targets.
- [ ] Use loading skeletons with accessible status text and avoid indefinite motion under reduced motion.

## Validation Checklist

- [ ] Hero stacks below 768px and becomes two equal columns at 768px and above.
- [ ] Navigation, filters, cards and footer work at 320px, 768px and 1280px.
- [ ] Hero image stays circular with `aspect-ratio: 1` and does not distort.
- [ ] Food images keep a 4:3 area and zoom stays clipped inside the wrapper.
- [ ] Hover lift, shadow and image zoom feel smooth and do not shift surrounding layout.
- [ ] Reduced-motion mode removes float and hover transitions.
- [ ] Category filter buttons have clear selected states and update the visible menu.
- [ ] Cart drawer opens/closes with keyboard, traps focus while open and updates count/subtotal.
- [ ] Light and dark themes pass contrast checks for text, buttons and borders.
- [ ] Skeleton loading state resolves into real cards with a status announcement.

## Deliverables

1. A complete responsive food ordering frontend with navigation, hero, category filters, menu cards, cart drawer, checkout layout, loading skeletons and light/dark themes.
2. Real image assets for at least three food items, optimised for the web with descriptive `alt` text.
3. JavaScript for category filtering, cart state, drawer focus management and theme selection.
4. Accessible forms and controls across the ordering flow.
5. A README listing setup, available scripts, image credits and what backend ordering/payment integration would require.

## Extension Challenge

Turn the static starter into a full ordering experience:

1. Add navigation with a brand, Menu/Offers links and a cart button showing an item count.
2. Add category filter buttons that filter cards with `aria-pressed` or tab semantics.
3. Implement the cart drawer using a modal dialog with quantity controls, subtotal and empty state.
4. Add loading skeletons while menu data loads, then announce completion.
5. Build a mobile-friendly checkout form with validation and error summaries.
6. Add a light/dark theme toggle using `color-scheme`, custom properties and `localStorage`.
7. Add keyboard roving tabindex or toolbar semantics to carousels if you add one.

## Key Points to Remember

- Combine `minmax(0, 1fr)` with mobile-first media queries for safe two-column heroes.
- `clamp()` creates fluid typography and spacing that adapts without many breakpoints.
- Auto-fit `minmax()` grids handle responsive card layouts elegantly.
- `aspect-ratio` plus `object-fit: cover` keeps food imagery consistent and undistorted.
- Wrapping image containers with `overflow: hidden` contains hover zoom effects.
- Card hover lift should use transforms rather than layout changes.
- Keyframe animation can add life, but `prefers-reduced-motion` must disable non-essential motion.
- The starter is a frontend foundation: complete navigation, filters, cart drawer, skeletons, checkout, themes and accessibility before calling the project finished.
- Image assets, complete secondary sections, working shopping carts, authentication and backend integrations must be added separately.
