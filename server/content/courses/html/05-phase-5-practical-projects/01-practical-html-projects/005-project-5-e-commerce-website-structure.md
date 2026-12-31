---
{
  "schemaVersion": 1,
  "id": "html-phase-5-projects-practical-html-projects-project-5-e-commerce-website-structure",
  "slug": "project-5-e-commerce-website-structure",
  "title": "Project 5: E-commerce Website Structure",
  "order": 5,
  "contentStatus": "published",
  "published": true,
  "tags": ["HTML", "Phase 5", "Project 5", "E-commerce", "Semantic HTML", "Forms", "Tables"],
  "role": "lesson",
  "topicGroup": "Practical HTML Projects",
  "difficulty": "advanced",
  "estimatedMinutes": 14
}
---
## Objective

Build the HTML structure of an **online shopping website** with product browsing, cart, checkout, authentication and order history pages.

Payments, authentication and order processing require secure backend implementations. In this project, focus on semantic structure, accessible forms, product images, navigation, tables and SEO.

## Required Pages and Features

| Page | Features |
| --- | --- |
| Homepage | Navigation, banner, categories |
| Products | Product images, names, prices |
| Product details | Description, specifications |
| Cart | Product table, quantity, total |
| Checkout | Address and delivery form |
| Login | Email and password |
| Registration | Account creation form |
| Orders | Order history table |

## Suggested Folder Structure

```plaintext
shop/
├── index.html
├── products.html
├── product-details.html
├── cart.html
├── checkout.html
├── login.html
├── register.html
├── orders.html
├── assets/
│   └── images/
├── css/
│   └── style.css
└── js/
    └── app.js
```

## Step 1: Shared Header and Navigation

```html
<header>
    <a href="index.html">ShopEase</a>

    <form action="products.html" method="get" role="search">
        <label for="site-search">Search products</label>
        <input type="search" id="site-search" name="q" placeholder="Search products">
        <button type="submit">Search</button>
    </form>

    <nav aria-label="Main navigation">
        <a href="index.html">Home</a>
        <a href="products.html">Products</a>
        <a href="cart.html">Cart</a>
        <a href="orders.html">Orders</a>
        <a href="login.html">Login</a>
    </nav>
</header>
```

## Step 2: Homepage Banner and Categories

```html
<main>
    <section class="hero" aria-labelledby="hero-title">
        <h1 id="hero-title">Everything You Need, Delivered</h1>
        <p>Shop electronics, fashion and home essentials at great prices.</p>
        <a href="products.html">Browse Products</a>
    </section>

    <section aria-labelledby="categories-title">
        <h2 id="categories-title">Shop by Category</h2>
        <ul>
            <li><a href="products.html?category=electronics">Electronics</a></li>
            <li><a href="products.html?category=fashion">Fashion</a></li>
            <li><a href="products.html?category=home">Home Essentials</a></li>
            <li><a href="products.html?category=books">Books</a></li>
        </ul>
    </section>
</main>
```

## Step 3: Product Listing Page

```html
<section aria-labelledby="products-title">
    <h1 id="products-title">All Products</h1>

    <article>
        <a href="product-details.html?id=101">
            <img
                src="assets/images/wireless-headphones.jpg"
                alt="Black wireless over-ear headphones"
                width="400"
                height="400"
                loading="lazy"
            >
        </a>
        <h2>Wireless Headphones</h2>
        <p>₹2,999</p>
        <a href="product-details.html?id=101">View Details</a>
    </article>

    <article>
        <a href="product-details.html?id=102">
            <img
                src="assets/images/coffee-maker.jpg"
                alt="Stainless steel drip coffee maker"
                width="400"
                height="400"
                loading="lazy"
            >
        </a>
        <h2>Drip Coffee Maker</h2>
        <p>₹1,899</p>
        <a href="product-details.html?id=102">View Details</a>
    </article>
</section>
```

## Step 4: Product Details Page

```html
<main>
    <nav aria-label="Breadcrumb">
        <ol>
            <li><a href="index.html">Home</a></li>
            <li><a href="products.html">Products</a></li>
            <li aria-current="page">Wireless Headphones</li>
        </ol>
    </nav>

    <article>
        <h1>Wireless Headphones</h1>

        <figure>
            <img
                src="assets/images/wireless-headphones.jpg"
                alt="Black wireless over-ear headphones"
                width="600"
                height="600"
            >
            <figcaption>Wireless over-ear headphones with 30-hour battery life</figcaption>
        </figure>

        <p class="price">₹2,999</p>

        <form action="cart.html" method="get">
            <label for="quantity">Quantity</label>
            <input type="number" id="quantity" name="quantity" value="1" min="1" max="10">

            <label for="color">Color</label>
            <select id="color" name="color">
                <option value="black">Black</option>
                <option value="silver">Silver</option>
            </select>

            <button type="submit">Add to Cart</button>
        </form>

        <section aria-labelledby="description-title">
            <h2 id="description-title">Description</h2>
            <p>Experience clear sound and active noise cancellation with a comfortable over-ear design.</p>
        </section>

        <section aria-labelledby="specs-title">
            <h2 id="specs-title">Specifications</h2>
            <table>
                <caption>Technical Specifications</caption>
                <tbody>
                    <tr>
                        <th scope="row">Battery Life</th>
                        <td>Up to 30 hours</td>
                    </tr>
                    <tr>
                        <th scope="row">Connectivity</th>
                        <td>Bluetooth 5.3</td>
                    </tr>
                    <tr>
                        <th scope="row">Weight</th>
                        <td>250 grams</td>
                    </tr>
                </tbody>
            </table>
        </section>
    </article>
</main>
```

## Step 5: Cart Page

```html
<main>
    <h1>Shopping Cart</h1>

    <table>
        <caption>Items in Your Cart</caption>
        <thead>
            <tr>
                <th scope="col">Product</th>
                <th scope="col">Price</th>
                <th scope="col">Quantity</th>
                <th scope="col">Subtotal</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <th scope="row">Wireless Headphones</th>
                <td>₹2,999</td>
                <td>
                    <label for="qty-headphones">Quantity</label>
                    <input type="number" id="qty-headphones" name="qtyHeadphones" value="1" min="1" max="10">
                </td>
                <td>₹2,999</td>
            </tr>
        </tbody>
        <tfoot>
            <tr>
                <th scope="row" colspan="3">Total</th>
                <td>₹2,999</td>
            </tr>
        </tfoot>
    </table>

    <a href="products.html">Continue Shopping</a>
    <a href="checkout.html">Proceed to Checkout</a>
</main>
```

Updating subtotals live requires JavaScript; the static table shows the correct structure.

## Step 6: Checkout Form

```html
<form action="/api/checkout" method="post">
    <fieldset>
        <legend>Shipping Address</legend>

        <label for="full-name">Full Name</label>
        <input type="text" id="full-name" name="fullName" autocomplete="name" required>

        <label for="address-line">Address</label>
        <input type="text" id="address-line" name="addressLine" autocomplete="street-address" required>

        <label for="city">City</label>
        <input type="text" id="city" name="city" autocomplete="address-level2" required>

        <label for="state">State</label>
        <input type="text" id="state" name="state" autocomplete="address-level1" required>

        <label for="postal-code">PIN Code</label>
        <input type="text" id="postal-code" name="postalCode" autocomplete="postal-code" pattern="[0-9]{6}" required>

        <label for="phone">Phone</label>
        <input type="tel" id="phone" name="phone" autocomplete="tel" required>
    </fieldset>

    <fieldset>
        <legend>Delivery Method</legend>

        <label>
            <input type="radio" name="delivery" value="standard" checked>
            Standard Delivery (3–5 days)
        </label>

        <label>
            <input type="radio" name="delivery" value="express">
            Express Delivery (1–2 days)
        </label>
    </fieldset>

    <button type="submit">Place Order</button>
</form>
```

## Step 7: Login and Registration Forms

```html
<!-- login.html -->
<form action="/api/login" method="post">
    <fieldset>
        <legend>Login</legend>

        <label for="login-email">Email</label>
        <input type="email" id="login-email" name="email" autocomplete="email" required>

        <label for="login-password">Password</label>
        <input type="password" id="login-password" name="password" autocomplete="current-password" required>

        <button type="submit">Login</button>
    </fieldset>
</form>

<!-- register.html -->
<form action="/api/register" method="post">
    <fieldset>
        <legend>Create Account</legend>

        <label for="reg-name">Full Name</label>
        <input type="text" id="reg-name" name="name" autocomplete="name" required>

        <label for="reg-email">Email</label>
        <input type="email" id="reg-email" name="email" autocomplete="email" required>

        <label for="reg-password">Password</label>
        <input type="password" id="reg-password" name="password" autocomplete="new-password" minlength="8" required>

        <label>
            <input type="checkbox" name="terms" required>
            I accept the terms and privacy policy.
        </label>

        <button type="submit">Create Account</button>
    </fieldset>
</form>
```

## Step 8: Orders Page

```html
<table>
    <caption>Your Orders</caption>
    <thead>
        <tr>
            <th scope="col">Order ID</th>
            <th scope="col">Date</th>
            <th scope="col">Items</th>
            <th scope="col">Total</th>
            <th scope="col">Status</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <th scope="row">#ORD-1001</th>
            <td><time datetime="2026-12-15">15 Dec 2026</time></td>
            <td>Wireless Headphones</td>
            <td>₹2,999</td>
            <td>Delivered</td>
        </tr>
    </tbody>
</table>
```

## Security & Backend Notes

- Never trust prices, quantities or totals submitted from the browser; recalculate on the server.
- Use HTTPS and secure payment processing (never handle raw card data in frontend code).
- Hash passwords on the backend; never store them in HTML or JavaScript.
- Use CSRF protection and authentication checks on order and checkout endpoints.
- Validate stock availability and address data on the server.
- Card payment fields are best handled through a trusted payment provider's hosted flow, not custom HTML forms.

## Accessibility & SEO Checklist

- [ ] Each page has a unique title and meta description.
- [ ] Product images have descriptive `alt` text and dimensions.
- [ ] Search, cart and checkout forms have labels and `name` attributes.
- [ ] Tables use captions and header cells (`th` with `scope`).
- [ ] Cart quantity inputs are labelled.
- [ ] Navigation is semantic and current page is marked.
- [ ] Checkout and auth forms use appropriate `autocomplete` tokens.
- [ ] Page uses semantic product/article structure for better search interpretation.

## Validation Checklist

- [ ] W3C Nu HTML Checker reports no errors.
- [ ] All eight pages exist and are linked correctly.
- [ ] Image and asset paths resolve.
- [ ] Form submission methods and actions make sense.
- [ ] Layout works on mobile widths.

## Deliverables

Eight linked HTML pages covering home, products, product details, cart, checkout, login, registration and orders, with accessible forms, semantic product markup and well-structured data tables.
