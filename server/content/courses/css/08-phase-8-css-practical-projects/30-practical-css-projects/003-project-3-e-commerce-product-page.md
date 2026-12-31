---
{
  "schemaVersion": 1,
  "id": "css-phase-8-projects-practical-css-projects-project-3-e-commerce-product-page",
  "slug": "project-3-e-commerce-product-page",
  "title": "Project 3: E-commerce Product Page",
  "order": 3,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "CSS",
    "Phase 8",
    "Project 3",
    "E-commerce",
    "CSS Grid"
  ],
  "role": "lesson",
  "topicGroup": "Practical CSS Projects",
  "difficulty": "intermediate",
  "estimatedMinutes": 35
}
---
## Objective

Create a responsive product detail page with an image gallery, product information and purchase controls. The layout stacks on mobile and becomes a balanced two-column product view on wider screens.

## Difficulty

**Intermediate**

## Skill Focus

- Responsive CSS Grid with media queries
- `minmax(0, 1fr)` for overflow-safe columns
- Aspect ratio and `object-fit` for product media
- Fluid typography with `clamp()`
- Image hover zoom with `overflow: hidden` and `transform`
- Accessible buttons and image alternatives
- Extending a starter into a complete commerce UI

## Required Sections and Features

- Product gallery with main image and room for thumbnails
- Product category, title and price
- Short description and rating display
- Add-to-cart / purchase controls
- Quantity selector and variant options when extended
- Responsive two-column layout from 768px
- Accessible focus states and descriptive alt text

## Suggested Folder Structure

```plaintext
product-page/
├── index.html
├── style.css
└── assets/
    └── images/
        ├── headphones-main.jpg
        ├── headphones-side.jpg
        └── headphones-case.jpg
```

## Preview Goal

The page shows a **SHOP.** brand and a premium audio product card. The gallery sits beside or above product information depending on viewport width. The product is titled **Wireless Headphones**, displays a five-star rating, the price **₹2,499**, a short description and a full-width **Add to Cart** button.

## HTML

```html
<main class="product">
    <section class="gallery">
        <img src="headphones.jpg" alt="Wireless headphones">
    </section>

    <section class="product-info">
        <p class="category">Premium Audio</p>

        <h1>Wireless Headphones</h1>

        <p class="price">₹2,499</p>

        <p>
            Comfortable design with immersive sound.
        </p>

        <button class="cart-button">
            Add to Cart
        </button>
    </section>
</main>
```

## CSS

```css
.product {
    width: min(92%, 1200px);
    margin: 40px auto;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 32px;
}

.gallery {
    background: #f1f5f9;
    border-radius: 20px;
    overflow: hidden;
}

.gallery img {
    display: block;
    width: 100%;
    aspect-ratio: 1;
    object-fit: contain;
    transition: transform 300ms ease;
}

.gallery:hover img {
    transform: scale(1.05);
}

.product-info h1 {
    font-size: clamp(1.8rem, 4vw, 3rem);
}

.price {
    font-size: 30px;
    font-weight: 700;
}

.cart-button {
    width: 100%;
    padding: 16px;
    background: #2563eb;
    color: white;
    border: none;
    border-radius: 10px;
    cursor: pointer;
}

@media (min-width: 768px) {
    .product {
        grid-template-columns: 1fr 1fr;
        align-items: center;
    }
}
```

## How It Works

- `.product` uses `width: min(92%, 1200px)` and `margin: 40px auto` to centre the content with fluid side gutters.
- The mobile-first grid is a single `minmax(0, 1fr)` column, which prevents wide content from forcing the track to overflow.
- The gallery clips its contents with `overflow: hidden` and rounded corners. The image uses `aspect-ratio: 1` and `object-fit: contain` so the entire product stays visible inside a square media area.
- Hovering the gallery scales the image to 1.05 over 300ms. Because the parent clips overflow, the zoom stays inside the rounded frame.
- The product heading uses fluid `clamp(1.8rem, 4vw, 3rem)` typography and the price uses a clear 30px bold style.
- At 768px and above, the grid switches to two equal columns with vertically centred product information.

## Responsive Behaviour

| Viewport | Expected behaviour |
| --- | --- |
| 320px | Single-column stack; image fits width; heading remains readable; Add to Cart spans the content width |
| 600px | Single-column layout with generous margins; gallery and info remain compact |
| 768px and above | Two-column layout with gallery on the left and product information on the right, vertically centred |
| 1200px and above | Product container caps at 1200px while keeping 4% side gutters |
| Reduced motion | Image hover zoom is disabled without hiding product details |

## Accessibility Checklist

- [ ] Use a meaningful `alt` text describing the product image; add empty `alt=""` only for purely decorative images.
- [ ] Keep one `<h1>` for the product title and a logical heading structure.
- [ ] Ensure the category and price are readable as text, not only visually styled symbols.
- [ ] Provide visible `:focus-visible` styling for the button and any gallery controls.
- [ ] Give icon-only controls accessible labels and keyboard activation.
- [ ] Announce cart updates with a status region when JavaScript is added.
- [ ] Provide non-motion hover states so keyboard and touch users can still identify interactivity.
- [ ] Respect `prefers-reduced-motion` for the image zoom.
- [ ] Check colour contrast for price, button and muted text.

## Validation Checklist

- [ ] Mobile layout has no horizontal scrolling at 320px.
- [ ] Desktop layout switches to two columns at 768px and aligns content cleanly.
- [ ] Product image keeps a 1:1 area and is not distorted.
- [ ] Add to Cart button remains usable with keyboard and has a visible focus state.
- [ ] Reduced-motion mode disables the image zoom transition.
- [ ] Price and title remain readable at 200% zoom.

## Deliverables

1. A responsive product page with the supplied starter completed.
2. Product image assets with optimised sizes and descriptive alt text.
3. Visible hover, focus and reduced-motion styles.
4. A short notes file listing which commerce features are static and which require JavaScript/backend support.

## Extension Challenge

Extend this project with a product carousel, quantity selector, discount labels, a related product grid and a shopping cart drawer.

Suggested implementation plan:

1. Add a thumbnail row with buttons that update the main image and an `aria-live` announcement.
2. Add a quantity stepper with labelled minus/plus buttons, disabled boundary states and a live subtotal.
3. Add a sale badge and crossed-out original price with an accessible text description.
4. Build a related-products Grid using `repeat(auto-fit, minmax(min(100%, 220px), 1fr))`.
5. Add a slide-in cart drawer using a `<dialog>` or accessible modal pattern, focus trapping and Escape-to-close behavior.

## Key Points to Remember

- Start with a single-column mobile grid using `minmax(0, 1fr)` to avoid grid blowout.
- `min(92%, 1200px)` gives fluid gutters and a maximum readable width.
- `aspect-ratio` plus `object-fit` controls media shape without distortion.
- `overflow: hidden` on the gallery keeps image zoom inside the frame.
- Fluid `clamp()` headings reduce the need for multiple font-size breakpoints.
- Hover zoom is decorative; provide keyboard focus states and reduced-motion support.
- A starter product page needs real images, cart logic and accessible state feedback for production use.
