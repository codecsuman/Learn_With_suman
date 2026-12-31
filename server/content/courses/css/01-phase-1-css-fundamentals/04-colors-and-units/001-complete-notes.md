---
{
  "schemaVersion": 1,
  "id": "css-phase-1-fundamentals-colors-and-units-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 4: CSS Colors & Units — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "CSS",
    "Phase 1",
    "Chapter 4",
    "Colors",
    "Units",
    "Viewport Units"
  ],
  "role": "lesson",
  "topicGroup": "Chapter 4: CSS Colors & Units",
  "difficulty": "beginner",
  "estimatedMinutes": 20
}
---
Colours make interfaces readable and expressive, while units control how sizes respond to fonts, containers and viewports. This chapter covers colour names, HEX, RGB/RGBA, HSL/HSLA, absolute and relative units, viewport units and CSS math functions.

## 4.1 CSS Color Names

CSS supports predefined colour names.

```css
h1 {
    color: red;
}

body {
    background-color: lightblue;
}
```

Common examples include `red`, `blue`, `green`, `orange`, `purple`, `tomato`, `skyblue`, `gold`, `navy`, `teal`, `coral` and `black`.

The full CSS named colour list includes many more names, but design systems usually define a small palette with variables for consistency. Named colours are convenient for learning and quick prototypes; HEX, RGB or HSL values give more precise control.

## 4.2 HEX Colors

HEX represents colours using hexadecimal values.

```css
color: #RRGGBB;
```

Each pair represents red, green and blue intensity, ranging from `00` to `FF`.

| Value | Colour |
| --- | --- |
| `#FF0000` | Red |
| `#00FF00` | Green |
| `#0000FF` | Blue |
| `#FFFFFF` | White |
| `#000000` | Black |
| `#2563EB` | Blue |
| `#9333EA` | Purple |
| `#0D9488` | Teal |
| `#F59E0B` | Amber |

HEX also supports shorthand and alpha transparency.

```css
color: #f00;       /* Red */
color: #ff0000;    /* Red */
color: #ff000080;  /* Approximately 50% opacity */
```

In an 8-digit HEX value, the final pair is the alpha channel. `80` in hexadecimal is 128 out of 255, which is approximately 50% opacity.

## 4.3 RGB and RGBA

RGB stands for Red, Green and Blue. Each channel ranges from `0` to `255`.

```css
color: rgb(255, 0, 0);
```

RGBA includes an alpha channel for transparency, with alpha ranging from `0` to `1` or as a percentage.

```css
background-color: rgba(255, 0, 0, 0.5);
```

Modern syntax uses spaces and a slash:

```css
background-color: rgb(255 0 0 / 50%);
```

### Interactive RGB colour mixer

The original lesson's RGB mixer starts from these channel values:

| Channel | Value |
| --- | --- |
| Red | 37 |
| Green | 99 |
| Blue | 235 |
| Alpha | 100% |

Equivalent formats for that colour:

```text
HEX       #2563EB
RGB       rgb(37, 99, 235)
RGBA      rgba(37, 99, 235, 1)
```

```css
.swatch {
    background-color: rgb(37 99 235 / 100%);
}
```

Changing alpha below `1` creates transparency, which blends with the background behind the element.

## 4.4 HSL and HSLA

HSL stands for Hue, Saturation and Lightness.

- **Hue:** Colour angle from `0°` to `360°`.
- **Saturation:** Colour intensity from `0%` to `100%`.
- **Lightness:** Brightness from `0%` (black) to `100%` (white).
- **Alpha:** Transparency when using HSLA.

```css
color: hsl(240, 100%, 50%);

background-color: hsla(240, 100%, 50%, 0.5);
```

Modern syntax also supports slash alpha:

```css
color: hsl(222 80% 50% / 50%);
```

### Interactive HSL example

The original lesson shows `hsl(222, 80%, 50%)` with hue `222°`, saturation `80%`, lightness `50%`.

```css
.accent {
    color: hsl(222, 80%, 50%);
}
```

HSL is convenient for creating palettes: keep hue and saturation steady while adjusting lightness for hover, border and background variants. However, HSL lightness is not perceptually uniform, so check contrast against the actual backgrounds.

## 4.5 Absolute Units

Absolute units have fixed relationships to CSS reference units.

| Unit | Meaning |
| --- | --- |
| `px` | CSS pixel |
| `cm` | Centimetre |
| `mm` | Millimetre |
| `in` | Inch |
| `pt` | Point |
| `pc` | Pica |

```css
.box {
    width: 300px;
    height: 200px;
    border: 2px solid black;
}
```

CSS pixels are not necessarily identical to physical device pixels. Browsers scale CSS pixels according to device pixel density and zoom. `px` is useful for borders, shadows and fine visual details, but relying only on `px` for fonts and layout can hurt accessibility and responsiveness.

## 4.6 Relative Units

Relative units depend on another measurement, such as font size or container size.

| Unit | Relative to |
| --- | --- |
| `%` | Property-specific reference size |
| `em` | Font size of the element, or inherited font size for `font-size` |
| `rem` | Root element font size |
| `ch` | Width of the zero character |
| `ex` | Font's x-height |

### em vs rem

```css
html {
    font-size: 16px;
}

.parent {
    font-size: 20px;
}

.child1 {
    font-size: 2em;
}

.child2 {
    font-size: 2rem;
}
```

Here, `.child1` becomes `40px`, while `.child2` becomes `32px`:

```text
2em × parent font size (20px) = 40px
2rem × root font size (16px) = 32px
```

For properties other than `font-size`, `em` is relative to the element's own computed font size, which can cause compounding when nested. `rem` stays tied to the root and is usually easier for consistent spacing and typography.

## 4.7 Viewport Units

Viewport units are relative to the viewport dimensions.

| Unit | Meaning |
| --- | --- |
| `vw` | 1% of viewport width |
| `vh` | 1% of viewport height |
| `vmin` | 1% of smaller viewport dimension |
| `vmax` | 1% of larger viewport dimension |
| `dvh` | 1% of dynamic viewport height |
| `svh` | 1% of small viewport height |
| `lvh` | 1% of large viewport height |

Mobile browser toolbars can expand or collapse as the user scrolls, changing the visible viewport. Dynamic, small and large viewport height units help manage this:
- `svh` uses the smallest viewport height.
- `lvh` uses the largest viewport height.
- `dvh` updates dynamically as browser UI changes.

### Interactive viewport calculator

For a viewport of `1280px` width and `720px` height:

| Unit | Value |
| --- | --- |
| `1vw` | `12.80px` |
| `1vh` | `7.20px` |
| `1vmin` | `7.20px` |
| `1vmax` | `12.80px` |

```css
.hero {
    min-height: 100svh;
    width: 100vw;
}
```

Be careful with `100vw`: if vertical scrollbars consume horizontal space, `100vw` can cause horizontal overflow. Prefer `width: 100%` for normal layout widths and use viewport units intentionally for full-bleed hero sections.

## 4.8 CSS Mathematical Functions

### calc()

Performs mathematical calculations, mixing compatible units.

```css
.container {
    width: calc(100% - 40px);
}
```

Remember spaces around `+` and `-` operators in `calc()`. `calc(100%-40px)` is invalid CSS.

### min()

Chooses the smallest supplied value.

```css
.container {
    width: min(90%, 1200px);
}
```

### max()

Chooses the largest supplied value.

```css
.box {
    width: max(300px, 50%);
}
```

### clamp()

Restricts a preferred value between a minimum and maximum.

```css
h1 {
    font-size: clamp(24px, 5vw, 48px);
}
```

### Interactive clamp example

The original lesson demonstrates a `clamp(24px, 5vw, 48px)` heading. At a screen width of `768px`:

```text
Preferred size: 5vw × 768px = 38.4px
Actual font size: 38.4px, because it lies between 24px and 48px
```

The font size never goes below `24px` or above `48px`. As the viewport widens, the preferred `5vw` value grows until it hits the `48px` maximum; on narrow screens it shrinks until it reaches the `24px` minimum.

## Mini-Project: Responsive Colour Card

Build a card that demonstrates colour formats, relative units and fluid sizing.

Requirements:

1. Define a root font size and use `rem` for the card's padding and heading margins.
2. Give the card a `#1e293b` background, a `rgb(51 65 85 / 0.8)` border and an `hsl(222, 80%, 50%)` accent heading.
3. Make the card width `min(100%, 360px)` and its heading size `clamp(1.5rem, 4vw, 2.25rem)`.
4. Create a translucent badge using `rgb(147 197 253 / 0.2)` and `ch`-based max width for a short code label.
5. Use a viewport-relative hero section with `min-height: 100svh` and check it on a mobile viewport.

Acceptance checklist:

- Every colour format appears at least once and is readable.
- The card does not overflow on a 320px-wide viewport.
- Text contrast is sufficient for normal text and headings.
- `calc()`, `min()` and `clamp()` are used correctly with spaces in calculations.
- The design still works if the user increases the browser font size.

## Key Points to Remember

- CSS colours can be written using names, HEX, RGB/RGBA and HSL/HSLA.
- `#ff0000` and `#f00` are equivalent red values; 8-digit HEX includes alpha.
- RGB channels range from 0–255; alpha ranges from 0–1 or 0%–100%.
- HSL describes hue (0–360), saturation and lightness, making palette adjustments easier.
- Absolute units such as `px` are fixed reference units; CSS px are not physical pixels.
- `em` is relative to the element or inherited font size, while `rem` is relative to the root font size.
- Viewport units include `vw`, `vh`, `vmin`, `vmax`, `dvh`, `svh` and `lvh`.
- `calc()`, `min()`, `max()` and `clamp()` let expressions adapt fluidly without JavaScript.

## Common Mistakes

| Mistake | Correction |
| --- | --- |
| Writing `calc(100%-40px)` without spaces | Write `calc(100% - 40px)` |
| Mixing incompatible units in `calc()` without a resolvable result | Use compatible dimensions, percentages or CSS variables |
| Expecting `em` to always equal the root font size | Use `rem` for root-relative sizing |
| Using `100vh` as the only mobile hero height | Consider `svh`, `dvh` or `min-height` with a fallback |
| Using `100vw` for normal full-width content | Use `width: 100%` to avoid scrollbar overflow |
| Choosing colours only by hex codes without checking contrast | Test contrast ratios between text and background colours |
| Assuming opacity only affects text colour | Use alpha in `rgba()`/`hsla()` for background-only transparency; `opacity` affects the entire element |
| Using `clamp()` without a valid preferred value | Order arguments as minimum, preferred, maximum |

## Practice Tasks

1. Create swatches for red, blue, green and orange using named colours, HEX, RGB and HSL formats.
2. Convert `#2563EB` to RGB and HSL notation.
3. Apply `rgba(255, 0, 0, 0.5)` to a box over two different backgrounds and compare the blended result.
4. Build a nested font example with `em` and `rem`; calculate the expected computed sizes before checking DevTools.
5. Create a hero section using `min-height: 100svh` and add a note about the fallback for older browsers.
6. Build a fluid heading with `clamp(24px, 5vw, 48px)` and test it at 320px, 768px and 1400px widths.
7. Use `min()` and `max()` to create a container that is never wider than 1200px and never narrower than 300px.
8. Reproduce the Responsive Colour Card mini project without copying the solution.

## Interview Questions

**1. What are the main ways to specify CSS colours?**  
Colour names, HEX, RGB/RGBA and HSL/HSLA are the common methods, along with modern colour spaces such as `oklch()`.

**2. What is the difference between RGB and RGBA?**  
RGBA adds an alpha channel for transparency, while RGB is fully opaque.

**3. What is the difference between HSL and HSLA?**  
HSLA adds an alpha channel to HSL. HSL describes hue, saturation and lightness; alpha controls transparency.

**4. What is the difference between `px` and `rem`?**  
`px` is an absolute CSS unit; `rem` is relative to the root font size. `rem` scales with root font settings and supports more consistent accessibility.

**5. What is the difference between `em` and `rem`?**  
`em` is relative to the element's own font size (or inherited font size for `font-size`), while `rem` is relative to the root element's font size.

**6. What are viewport units?**  
Units relative to the viewport dimensions: `vw`, `vh`, `vmin`, `vmax`, plus dynamic, small and large viewport height variants for mobile browser UI.

**7. What does `clamp(1rem, 2.5vw, 2rem)` do?**  
It chooses the preferred `2.5vw` value but never lets the result fall below `1rem` or rise above `2rem`.

**8. Why might `100vh` cause layout issues on mobile browsers?**  
Mobile browser bars change the visible viewport height, so `100vh` can refer to a height larger than the currently visible area. `svh`/`dvh` and careful layout help fix this.

**9. How does `calc()` handle mixed units?**  
It evaluates compatible length expressions at runtime, allowing combinations such as `calc(100% - 40px)`, provided the resulting expression is valid for the property.

**10. Why should you avoid setting all text sizes in `px`?**  
Users may need to scale text for readability; root-relative units and fluid `clamp()` sizing respect user preferences better.

## Quick Revision Checklist

- [ ] I can write colours using names, HEX, RGB/RGBA and HSL/HSLA.
- [ ] I understand HEX shorthand and 8-digit alpha.
- [ ] I can explain the RGB, HSL and alpha channels.
- [ ] I can list absolute and relative length units.
- [ ] I can calculate `em` and `rem` values correctly.
- [ ] I can use viewport units including mobile viewport-height variants.
- [ ] I can use `calc()`, `min()`, `max()` and `clamp()` safely.
- [ ] I built the Responsive Colour Card mini project.
