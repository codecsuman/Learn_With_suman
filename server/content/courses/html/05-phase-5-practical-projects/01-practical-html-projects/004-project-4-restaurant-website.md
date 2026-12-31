---
{
  "schemaVersion": 1,
  "id": "html-phase-5-projects-practical-html-projects-project-4-restaurant-website",
  "slug": "project-4-restaurant-website",
  "title": "Project 4: Restaurant Website",
  "order": 4,
  "contentStatus": "published",
  "published": true,
  "tags": ["HTML", "Phase 5", "Project 4", "Restaurant", "Multimedia", "Forms"],
  "role": "lesson",
  "topicGroup": "Practical HTML Projects",
  "difficulty": "intermediate",
  "estimatedMinutes": 12
}
---
## Objective

Build a **multipage restaurant website** using semantic HTML, responsive images, figures, multimedia, navigation, forms, tables and rich content sections.

## Required Pages

| Page | Purpose |
| --- | --- |
| `index.html` | Home page with hero, highlights and call-to-action |
| `about.html` | Restaurant story, values and team |
| `menu.html` | Food menu organized by category with prices |
| `gallery.html` | Photo gallery of dishes and interior |
| `reservation.html` | Table reservation form |
| `contact.html` | Contact details, map and contact form |

## Suggested Folder Structure

```plaintext
restaurant/
├── index.html
├── about.html
├── menu.html
├── gallery.html
├── reservation.html
├── contact.html
├── assets/
│   ├── images/
│   ├── video/
│   └── audio/
├── css/
│   └── style.css
└── js/
    └── app.js
```

## HTML Concepts Practised

Responsive images, figures and captions, multimedia, semantic navigation, forms, tables and structured content.

## Step 1: Shared Header and Navigation

```html
<header>
    <a href="index.html">
        <img src="assets/images/logo.svg" alt="Velora Dine logo" width="150" height="48">
    </a>

    <nav aria-label="Main navigation">
        <a href="index.html" aria-current="page">Home</a>
        <a href="about.html">About</a>
        <a href="menu.html">Menu</a>
        <a href="gallery.html">Gallery</a>
        <a href="reservation.html">Reservation</a>
        <a href="contact.html">Contact</a>
    </nav>
</header>
```

## Step 2: Home Page Hero and Highlights

```html
<main>
    <section class="hero" aria-labelledby="hero-title">
        <h1 id="hero-title">Fresh Food, Warm Moments</h1>
        <p>Authentic flavours prepared daily with locally sourced ingredients.</p>
        <a href="reservation.html">Reserve a Table</a>
    </section>

    <section aria-labelledby="highlights-title">
        <h2 id="highlights-title">Why Choose Velora Dine?</h2>
        <ul>
            <li>Seasonal menu crafted by experienced chefs</li>
            <li>Vegetarian, vegan and gluten-free options</li>
            <li>Family-friendly dining and private events</li>
        </ul>
    </section>

    <section aria-labelledby="featured-title">
        <h2 id="featured-title">Chef's Specials</h2>

        <article>
            <figure>
                <img
                    src="assets/images/paneer-tikka.jpg"
                    alt="Chargrilled paneer tikka served with mint chutney"
                    width="600"
                    height="400"
                    loading="lazy"
                >
                <figcaption>Paneer Tikka — ₹260</figcaption>
            </figure>
            <h3>Paneer Tikka</h3>
            <p>Marinated cottage cheese grilled in a clay oven and served with mint chutney.</p>
        </article>
    </section>
</main>
```

## Step 3: Menu Page with a Data Table

```html
<section aria-labelledby="menu-title">
    <h1 id="menu-title">Our Menu</h1>

    <table>
        <caption>Starters Menu</caption>
        <thead>
            <tr>
                <th scope="col">Dish</th>
                <th scope="col">Description</th>
                <th scope="col">Price</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <th scope="row">Paneer Tikka</th>
                <td>Grilled cottage cheese with mint chutney</td>
                <td>₹260</td>
            </tr>
            <tr>
                <th scope="row">Veg Spring Rolls</th>
                <td>Crispy rolls stuffed with seasonal vegetables</td>
                <td>₹180</td>
            </tr>
            <tr>
                <th scope="row">Tomato Basil Soup</th>
                <td>Slow-roasted tomatoes, basil and garlic</td>
                <td>₹150</td>
            </tr>
        </tbody>
    </table>
</section>
```

Use a separate table per category (Starters, Main Course, Desserts, Beverages) or one table with category headings. Keep prices aligned consistently.

## Step 4: Gallery Page with Responsive Images

```html
<section aria-labelledby="gallery-title">
    <h1 id="gallery-title">Gallery</h1>

    <figure>
        <img
            src="assets/images/dining-hall-1200.jpg"
            srcset="
                assets/images/dining-hall-600.jpg 600w,
                assets/images/dining-hall-1200.jpg 1200w
            "
            sizes="(max-width: 700px) 100vw, 600px"
            alt="Warmly lit dining hall with wooden tables"
            width="1200"
            height="800"
            loading="lazy"
        >
        <figcaption>Our main dining hall</figcaption>
    </figure>

    <figure>
        <img
            src="assets/images/chef-special-1200.jpg"
            alt="Chef garnishing a pasta dish"
            width="1200"
            height="800"
            loading="lazy"
        >
        <figcaption>Prepared fresh in our kitchen</figcaption>
    </figure>
</section>
```

## Step 5: Multimedia on the About Page

```html
<section aria-labelledby="story-title">
    <h2 id="story-title">Our Story</h2>

    <video controls width="720" poster="assets/images/kitchen-poster.jpg">
        <source src="assets/video/kitchen-tour.webm" type="video/webm">
        <source src="assets/video/kitchen-tour.mp4" type="video/mp4">
        <track
            src="assets/video/captions-en.vtt"
            kind="captions"
            srclang="en"
            label="English"
            default
        >
        Your browser does not support the video element.
    </video>
</section>
```

You can also add an `<audio>` element for a short kitchen podcast or ambient interview, with fallback text and multiple sources.

## Step 6: Reservation Form

```html
<form action="/reservations" method="post">
    <fieldset>
        <legend>Reserve Your Table</legend>

        <label for="name">Full Name</label>
        <input type="text" id="name" name="name" autocomplete="name" required>

        <label for="phone">Phone</label>
        <input type="tel" id="phone" name="phone" autocomplete="tel" required>

        <label for="email">Email</label>
        <input type="email" id="email" name="email" autocomplete="email">

        <label for="date">Date</label>
        <input type="date" id="date" name="date" required>

        <label for="time">Time</label>
        <input type="time" id="time" name="time" required>

        <label for="guests">Number of Guests</label>
        <input type="number" id="guests" name="guests" min="1" max="20" value="2" required>

        <label for="occasion">Occasion</label>
        <select id="occasion" name="occasion">
            <option value="none">No special occasion</option>
            <option value="birthday">Birthday</option>
            <option value="anniversary">Anniversary</option>
            <option value="business">Business Dinner</option>
        </select>

        <label for="notes">Special Requests</label>
        <textarea id="notes" name="notes" rows="4" maxlength="300"></textarea>

        <button type="submit">Submit Reservation</button>
    </fieldset>
</form>
```

## Step 7: Contact Page

```html
<section aria-labelledby="contact-title">
    <h1 id="contact-title">Contact Us</h1>

    <address>
        <p>123 Park Street, Kolkata, West Bengal 700016</p>
        <p>Phone: <a href="tel:+911234567890">+91 12345 67890</a></p>
        <p>Email: <a href="mailto:hello@veloradine.example">hello@veloradine.example</a></p>
    </address>

    <h2>Opening Hours</h2>
    <ul>
        <li>Monday to Friday: 11:00 AM – 10:00 PM</li>
        <li>Saturday and Sunday: 10:00 AM – 11:00 PM</li>
    </ul>
</section>
```

## Accessibility & SEO Checklist

- [ ] Every page has a unique `<title>` and meta description.
- [ ] Images have descriptive `alt` text; decorative images use `alt=""`.
- [ ] Responsive images use `srcset` and `sizes`; dimensions are set.
- [ ] Videos have `controls`, captions via `<track>` and a poster image.
- [ ] Every form control has a label and validation where appropriate.
- [ ] Menu tables use `<caption>` and `<th scope="col">`.
- [ ] Current page is marked with `aria-current="page"`.

## Validation Checklist

- [ ] W3C Nu HTML Checker reports no errors.
- [ ] All navigation links and asset paths work.
- [ ] Forms have `method`, `action` and `name` attributes.
- [ ] Page is usable on mobile and desktop widths.

## Deliverables

Six linked HTML pages with valid semantic markup, responsive image markup, a captioned video, a reservation form and menu tables.
