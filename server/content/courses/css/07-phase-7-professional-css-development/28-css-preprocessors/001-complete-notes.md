---
{
  "schemaVersion": 1,
  "id": "css-phase-7-professional-css-preprocessors-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 28: CSS Preprocessors — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "CSS",
    "Phase 7",
    "Chapter 28",
    "Sass",
    "SCSS",
    "Preprocessor",
    "Mixins"
  ],
  "role": "lesson",
  "topicGroup": "Chapter 28: CSS Preprocessors",
  "difficulty": "advanced",
  "estimatedMinutes": 24
}
---
Sass is a CSS preprocessor that adds programming-like features to stylesheets and compiles them into ordinary CSS. It helps manage large stylesheets with variables, nesting, mixins, functions, partials and loops while producing browser-ready CSS.

## 28.1 What is Sass?

Sass is a CSS preprocessor: you write Sass or SCSS source files, run the Sass compiler and output standard CSS that browsers understand. Browsers never execute SCSS directly.

Sass supports two syntaxes:

| Sass | SCSS |
| --- | --- |
| `.sass` extension | `.scss` extension |
| Indentation-based | CSS-like braces |
| No semicolons required | Uses semicolons |
| Different from normal CSS syntax | Familiar to CSS developers |

### Working principle

The compiler parses the Sass source, evaluates variables, mixins, functions, nesting and control directives, then emits plain CSS. Features that only exist to organize source code disappear in the output, while generated selectors and declarations remain. SCSS is a superset of CSS: valid CSS is generally valid SCSS, which makes migration easier.

### Practical applications

- Shared design variables across components.
- Reusable mixins for repeated declaration groups such as flex centring or buttons.
- Partials for splitting large stylesheets into maintainable files.
- Loops for generating utility spacing or grid classes.
- Functions for computing spacing, fluid sizes or color adjustments at build time.

## 28.2 Installing Sass

For a Vite or Node.js frontend project:

```bash
npm install -D sass
```

Create a stylesheet:

```plaintext
src/styles/main.scss
```

Import it:

```javascript
import "./styles/main.scss";
```

When `sass` is installed, a Vite project can import `.scss` files directly; Vite invokes the Sass compiler during development and production builds. For standalone projects, you can also run the Sass CLI with `npx sass`.

### Folder setup

Keep source SCSS in a `styles/` or `scss/` folder and let the build output compiled CSS into a separate `dist/` or `public/` folder. Never edit generated CSS by hand, because it will be overwritten on the next compile.

## 28.3 SCSS variables

SCSS variables are declared with `$` and hold reusable values resolved at compile time.

```scss
$primary: #2563eb;
$radius: 12px;
$spacing: 16px;

.card {
    background: $primary;
    padding: $spacing;
    border-radius: $radius;
}
```

Compiled CSS:

```css
.card {
    background: #2563eb;
    padding: 16px;
    border-radius: 12px;
}
```

| SCSS variables | CSS custom properties |
| --- | --- |
| `$primary` | `--primary` |
| Compile-time | Runtime |
| Resolved during compilation | Available in browser |
| Cannot directly change with browser JS | Can change with JavaScript |
| Useful for generating CSS | Useful for dynamic themes |

### How they differ

SCSS variables are replaced by their values before the CSS reaches the browser, so they disappear from the final stylesheet. CSS custom properties remain live and can be updated by media queries, classes or JavaScript. Use SCSS variables for build-time configuration and CSS custom properties for runtime theming. You can even output custom properties from SCSS variables.

## 28.4 SCSS nesting

```scss
.navbar {
    display: flex;

    .logo {
        font-size: 24px;
    }

    a {
        color: white;

        &:hover {
            color: lightblue;
        }
    }
}
```

Compiled CSS:

```css
.navbar {
    display: flex;
}

.navbar .logo {
    font-size: 24px;
}

.navbar a {
    color: white;
}

.navbar a:hover {
    color: lightblue;
}
```

Nesting mirrors the HTML structure and keeps component styles grouped. Unlike native CSS nesting, SCSS permits descendant nesting without `&`, though `&` is still used for compound selectors such as `&:hover`, `&--modifier` and `&__element`. Keep nesting shallow (ideally two or three levels) because deep nesting creates long, highly specific selectors that are hard to override.

## 28.5 Mixins

Mixins define reusable groups of declarations.

```scss
@mixin flex-center {
    display: flex;
    justify-content: center;
    align-items: center;
}

.modal {
    @include flex-center;
}

.loader {
    @include flex-center;
}
```

Parameterized mixin:

```scss
@mixin button($background, $color) {
    background: $background;
    color: $color;
    padding: 12px 24px;
    border-radius: 8px;
    border: none;
}

.primary {
    @include button(blue, white);
}

.success {
    @include button(green, white);
}
```

Mixins are included with `@include`. They can accept parameters and default values, allowing reusable style patterns that generate different CSS for each use. Unlike a class, a mixin does not add a reusable class to the HTML; it injects declarations into the rules where it is included, avoiding extra markup classes and keeping the generated CSS self-contained.

### When to use mixins vs classes

Use a shared class when the same visual component appears in HTML repeatedly and can carry the class. Use a mixin when different selectors need the same declaration pattern without sharing a class, or when the declarations must be parameterized.

## 28.6 SCSS functions

Functions calculate and return values.

```scss
@function spacing($value) {
    @return $value * 8px;
}

.card {
    padding: spacing(3);
}
```

Compiled CSS:

```css
.card {
    padding: 24px;
}
```

Functions use `@function` and `@return`, can take arguments and are evaluated at compile time. They are ideal for repeated calculations such as spacing scales, grid math or color adjustments. Sass also ships built-in modules for color, math, lists and maps, such as `sass:math` and `sass:color`.

### Mixin vs function

| Mixin | Function |
| --- | --- |
| Outputs declarations or rules | Returns a single computed value |
| Used with `@include` | Used inside a property value |
| Can accept parameters and content blocks | Must return a value with `@return` |
| For repeated style blocks | For calculations and value transformations |

## 28.7 SCSS partials and modules

Partials are reusable Sass files commonly named with an underscore.

```plaintext
styles/
├── _variables.scss
├── _mixins.scss
├── _buttons.scss
└── main.scss
```

`_variables.scss`:

```scss
$primary: #2563eb;
```

`main.scss`:

```scss
@use "variables" as v;

.button {
    background: v.$primary;
}
```

Modern Sass recommends `@use` and `@forward` instead of the deprecated Sass `@import` mechanism. `@use` loads a module once and namespaces its members, preventing name collisions. `@forward` re-exports members from a module so a central index file can expose shared Sass APIs.

### Module namespace example

```scss
// styles/_tokens.scss
$primary: #2563eb;
$radius: 12px;
```

```scss
// styles/main.scss
@use "tokens" as t;

.card {
    background: t.$primary;
    border-radius: t.$radius;
}
```

You can also use `@use "tokens" as *;` to bring members into scope without a namespace, but explicit namespaces usually make large projects clearer.

## 28.8 SCSS compilation

```bash
npx sass input.scss output.css
```

Watch mode:

```bash
npx sass --watch input.scss output.css
```

Compressed output:

```bash
npx sass input.scss output.css --style=compressed
```

The CLI compiles once, watches for changes with `--watch` or minifies with `--style=compressed`. Source maps can help debugging compiled styles in DevTools. In a Vite, webpack or similar build pipeline, the bundler invokes Sass and handles watching and compression automatically.

### Production practice

- Keep generated CSS out of source control.
- Use source maps in development and avoid shipping them publicly if source exposure is a concern.
- Run the Sass compiler in CI so syntax errors fail the build.
- Prefer the modern module system and avoid deprecated `@import`.

## 28.9 Advanced SCSS loops

```scss
@for $i from 1 through 5 {
    .m-#{$i} {
        margin: $i * 4px;
    }
}
```

Generated CSS:

```css
.m-1 { margin: 4px; }
.m-2 { margin: 8px; }
.m-3 { margin: 12px; }
.m-4 { margin: 16px; }
.m-5 { margin: 20px; }
```

`@for` iterates over a range, and interpolation `#{$i}` inserts the loop value into selectors or property values. This is useful for generated spacing utilities, grid column classes, animation delays and repeated patterns. Keep generated utilities focused and consider whether modern CSS custom properties or native CSS features already solve the problem without extra generated CSS.

### Other control directives

Sass also provides `@each` for lists/maps and `@while` for condition-based loops. Use maps with `@each` to generate utility classes from tokens and keep the source compact.

## Mini-Project: SCSS Design System Starter

Build a small SCSS-driven component kit with variables, a partial, a mixin, a function and a loop, then inspect the compiled CSS.

### Requirements

- `_tokens.scss` partial with color, spacing and radius variables.
- `_mixins.scss` with a reusable focus-ring mixin and a button mixin.
- `main.scss` using `@use` modules, a function and a `@for` loop for margin utilities.
- A card and two buttons compiled into standard CSS.
- Output generated with compressed style for production check.

### Folder structure

```plaintext
scss/
├── _tokens.scss
├── _mixins.scss
└── main.scss
```

```scss
// _tokens.scss
$primary: #2563eb;
$success: #059669;
$text: #0f172a;
$surface: #ffffff;
$page: #f8fafc;
$spacing: 8px;
$radius: 12px;
```

```scss
// _mixins.scss
@mixin focus-ring {
    outline: 3px solid #60a5fa;
    outline-offset: 3px;
}

@mixin button($bg, $fg: white) {
    padding: 12px 20px;
    border: 0;
    border-radius: 10px;
    background: $bg;
    color: $fg;
    font: inherit;
    font-weight: 700;
    cursor: pointer;

    &:focus-visible {
        @include focus-ring;
    }
}
```

```scss
// main.scss
@use "tokens" as t;
@use "mixins" as m;

@function space($steps) {
    @return $steps * t.$spacing;
}

* {
    box-sizing: border-box;
}

body {
    margin: 0;
    min-height: 100vh;
    padding: space(4);
    font-family: Arial, sans-serif;
    background: t.$page;
    color: t.$text;
}

.card {
    max-width: 460px;
    padding: space(4);
    background: t.$surface;
    border: 1px solid #e2e8f0;
    border-radius: t.$radius;
    box-shadow: 0 12px 30px rgb(15 23 42 / 10%);
}

.card__title {
    margin-top: 0;
}

.button {
    @include m.button(t.$primary);
}

.button--success {
    @include m.button(t.$success);
}

@for $i from 1 through 4 {
    .mt-#{$i} {
        margin-top: space($i);
    }
}
```

Compile:

```bash
npx sass scss/main.scss dist/main.css --style=compressed
```

### Acceptance checklist

- [ ] The compiled CSS contains no `$` variables, mixins or `@for` loops.
- [ ] The card and both button variants render with the expected spacing and colors.
- [ ] Keyboard focus shows the mixin-generated outline on both buttons.
- [ ] Generated `.mt-1` through `.mt-4` classes produce 8px increments.
- [ ] The production file is compressed and loads correctly in the browser.

## Key Points to Remember

- Sass is a preprocessor compiled to ordinary CSS; browsers do not run SCSS directly.
- Sass has indentation-based `.sass` syntax and CSS-like `.scss` syntax.
- SCSS variables (`$name`) are compile-time values; CSS custom properties (`--name`) are runtime values.
- Nesting groups related selectors; keep nesting shallow to avoid specificity and maintenance problems.
- Mixins (`@mixin`/`@include`) reuse groups of declarations and can accept parameters.
- Functions (`@function`/`@return`) compute and return values.
- Partials are typically named with a leading underscore; `@use` loads them with namespaces.
- Modern Sass prefers `@use` and `@forward` over deprecated `@import`.
- Compile with `npx sass`, use `--watch` during development and `--style=compressed` for production.
- Loops such as `@for` generate repeated classes, with interpolation `#{$i}` inserting values.
- Use build tooling to compile, minify and source-map SCSS automatically.

## Common Mistakes

| Mistake | Correction |
| --- | --- |
| Importing `.scss` directly in the browser without compiling | Compile to CSS through Vite, Sass CLI or another build tool |
| Expecting SCSS variables to update at runtime | Use CSS custom properties for JavaScript-driven themes |
| Deeply nesting selectors | Limit nesting depth and use clear component naming |
| Using `@import` in new Sass code | Prefer `@use` and `@forward` modules |
| Forgetting namespace when using `@use "tokens" as t` | Reference `t.$primary`; or choose `as *` intentionally |
| Using a mixin when a shared class would avoid duplicated CSS | Choose classes for repeated components and mixins for declaration patterns or parameterization |
| Returning nothing from an `@function` | Always return a value with `@return` |
| Committing compiled CSS alongside uncompiled SCSS carelessly | Decide on source/build output strategy and keep generated files out of manual edits |
| Interpolating values without considering quoting or units | Test generated selectors and values; remember interpolation can turn values into strings |

## Practice Tasks

1. Install Sass in a small Vite or Node project and import a `main.scss` file.
2. Define SCSS variables for primary color, radius and spacing, then compile a card.
3. Compare an SCSS variable with a CSS custom property in a theme example.
4. Write a nested navbar with logo, link and hover states, then inspect compiled selectors.
5. Create a `flex-center` mixin and apply it to two components.
6. Create a parameterized button mixin with two color variants.
7. Write a spacing function that multiplies a value by 8px.
8. Split variables and mixins into partials and load them with `@use`.
9. Generate `.m-1` through `.m-5` margin classes with `@for`.
10. Complete the SCSS Design System Starter mini project.

## Interview Questions

**1. What is Sass?**  
Sass is a CSS preprocessor that adds variables, nesting, mixins, functions, modules and control directives, then compiles source files into standard CSS.

**2. What is the difference between Sass and SCSS syntax?**  
Sass uses indentation and no semicolons with `.sass` files; SCSS uses CSS-like braces and semicolons with `.scss` files and is closer to standard CSS.

**3. What is the difference between SCSS variables and CSS custom properties?**  
SCSS variables are compile-time values replaced during compilation. CSS custom properties are runtime properties available in the browser that can inherit, cascade and change with JavaScript.

**4. How do you define and use an SCSS variable?**  
Declare `$primary: #2563eb;` and use it as `background: $primary;`.

**5. What is a mixin?**  
A reusable group of declarations defined with `@mixin` and included with `@include`, optionally with parameters.

**6. What is the difference between a mixin and a function?**  
A mixin outputs declarations or rules via `@include`; a function computes and returns a value via `@return` for use in a property value.

**7. What is a Sass partial?**  
A reusable Sass file, commonly prefixed with an underscore such as `_tokens.scss`, intended to be loaded into another stylesheet.

**8. Why is `@use` preferred over `@import`?**  
`@use` loads modules once, provides namespacing to avoid collisions and is part of the modern Sass module system; `@import` is deprecated.

**9. How do you compile SCSS?**  
Install Sass and run `npx sass input.scss output.css`; use `--watch` for development and `--style=compressed` for minified output, or let Vite compile imported SCSS files.

**10. How do you generate margin utility classes with a loop?**  
Use `@for $i from 1 through 5` and interpolate the index into the class name, such as `.m-#{$i} { margin: $i * 4px; }`.

## Quick Revision Checklist

- [ ] I can explain what Sass is and how compilation works.
- [ ] I can compare Sass and SCSS syntax.
- [ ] I can declare and use SCSS variables.
- [ ] I can explain SCSS variables vs CSS custom properties.
- [ ] I can write shallow SCSS nesting and predict compiled selectors.
- [ ] I can create and include mixins with parameters.
- [ ] I can write functions and distinguish them from mixins.
- [ ] I can split partials and load them with `@use`.
- [ ] I can compile with watch and compressed modes.
- [ ] I can generate utility classes with `@for`.
- [ ] I completed the SCSS Design System Starter mini project.
