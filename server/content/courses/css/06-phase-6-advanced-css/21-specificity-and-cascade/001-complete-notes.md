---
{
  "schemaVersion": 1,
  "id": "css-phase-6-advanced-specificity-and-cascade-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 21: CSS Specificity & Cascade — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "CSS",
    "Phase 6",
    "Chapter 21",
    "Specificity",
    "Cascade",
    "Inheritance",
    "Cascade Layers"
  ],
  "role": "lesson",
  "topicGroup": "Chapter 21: CSS Specificity & Cascade",
  "difficulty": "advanced",
  "estimatedMinutes": 22
}
---
The cascade is the algorithm that decides which declaration wins when multiple CSS rules apply to the same element. Specificity is one part of that decision, alongside origin, importance, cascade layers, scoping proximity and source order. Understanding these rules lets you predict styles and fix conflicts without adding `!important` everywhere.

## 21.1 What is the CSS cascade?

The cascade is the process the browser uses to determine which CSS declaration wins when multiple rules apply to the same element.

```css
p {
    color: red;
}

p {
    color: blue;
}
```

Output: blue, because both rules have equal priority and the second appears later.

The cascade considers factors including:

1. Relevance of the rule to the element.
2. Origin and importance: user-agent, user and author styles, plus `!important` declarations.
3. Cascade layers declared with `@layer`.
4. Specificity of the selector within the relevant origin and layer.
5. Scoping proximity for `@scope` rules.
6. Source order: later declarations win when everything else is equal.

### How the cascade works

Imagine several stylesheets fighting over one `color` declaration. The browser collects every matching declaration, groups them by origin and importance, orders layers, compares specificity and finally uses source order as a tie-breaker. Only the winning declaration for each property is applied. Declarations that lose are not errors; they are simply overridden for that element.

### Practical applications

The cascade enables sensible defaults that are easy to override, design-system component styles with utility classes, user agent styles that can be reset, and theme layers that can be reordered. It is the reason global styles and component styles can coexist without constant selector battles when the architecture is planned well.

## 21.2 CSS specificity

Specificity determines the relative priority of selectors within the applicable cascade context.

| Selector | Specificity |
| --- | --- |
| `*` | 0-0-0 |
| `p` | 0-0-1 |
| `::before` | 0-0-1 |
| `.card` | 0-1-0 |
| `[type="text"]` | 0-1-0 |
| `:hover` | 0-1-0 |
| `#header` | 1-0-0 |
| `.card p` | 0-1-1 |
| `#header .nav a` | 1-1-1 |

The three columns represent ID selectors, class-like selectors and type-like selectors.

- **IDs:** `#header` counts in the first column.
- **Class-like selectors:** classes, attribute selectors and pseudo-classes (such as `:hover`) count in the second column, giving `0-1-0` for a single one.
- **Types:** element names such as `p`, `a` and `div`, plus pseudo-elements such as `::before`, count in the third column, giving `0-0-1` for a single one.
- The universal selector `*` and combinators add zero specificity.

### Example

```html
<p id="message" class="text">
    Hello CSS
</p>
```

```css
p {
    color: red;
}

.text {
    color: green;
}

#message {
    color: blue;
}
```

Output: blue.

| Selector | Specificity | Colour |
| --- | --- | --- |
| Element selector `p` | 0-0-1 | red |
| Class selector `.text` | 0-1-0 | green |
| ID selector `#message` | 1-0-0 | blue |

Specificity is compared column by column, not as an ordinary numeric score. `0-1-0` outranks `0-0-9`; a higher first column always wins over any number of lower-column selectors. The ID rule has the highest specificity here, so blue is applied regardless of order. Inline styles normally override ordinary author stylesheet declarations, but importance and cascade origins can change the result. `!important` and cascade layers also sit above ordinary specificity in the cascade order.

### Practical guidance

Keep specificity low and predictable. Prefer class selectors and single-class component styles, avoid IDs for styling, and avoid deeply nested selectors. Low-specificity styles are easier to override with utility classes, themes and state modifiers.

## 21.3 CSS inheritance

Inheritance allows certain properties to pass from parent elements to child elements.

```css
body {
    color: #334155;
    font-family: Arial, sans-serif;
}
```

Child elements generally inherit these properties unless an explicit declaration overrides them.

| Normally inherited | Normally not inherited |
| --- | --- |
| `color` | `margin` |
| `font-family` | `padding` |
| `font-size` | `border` |
| `font-weight` | `width` |
| `line-height` | `background-color` |
| `text-align` | `height` |

Inherited properties usually relate to text and typography and flow naturally into descendants. Non-inherited properties control the element's own box or background and would cause surprising results if every child inherited them.

CSS-wide keywords:

```css
color: inherit;
color: initial;
color: unset;
color: revert;
color: revert-layer;
```

| Keyword | Meaning |
| --- | --- |
| `inherit` | Uses parent's computed value |
| `initial` | Uses property's initial value |
| `unset` | Inherits if normally inherited, otherwise initial |
| `revert` | Rolls back to a lower cascade origin |
| `revert-layer` | Rolls back the current cascade layer |

### How inheritance works

Inheritance happens when no declaration wins for an inherited property on the child. The child then takes the parent's computed value. This is why setting `font-family` and `color` on `body` styles the whole document, while setting a `background-color` on a parent does not automatically give children that background. Using `inherit` explicitly can force a non-inherited property, while `initial` resets to the specification default (for example, `color` initial is often the browser's CanvasText).

## 21.4 Source order

When competing declarations have equal cascade priority, specificity and applicable scoping proximity, the later declaration wins.

```css
.button {
    background: blue;
}

.button {
    background: green;
}
```

Output: green.

Source order is the final tie-breaker. It is also why stylesheet import order matters: styles loaded later can override earlier ones when specificity is equal. Keep component styles and utility styles in a deliberate order so overrides are intentional.

## 21.5 !important

The `!important` flag changes a declaration's cascade importance.

```css
.text {
    color: red !important;
}

#message {
    color: blue;
}
```

The important red declaration wins over the normal blue declaration, even though `#message` has higher specificity. Importance is evaluated before specificity within the same origin and layer context.

Avoid unnecessary `!important` because it makes styles difficult to override and maintain. It is justified in rare cases such as utility classes that must beat component styles, emergency overrides, or user accessibility preferences, but frequent use usually signals an architecture or specificity problem. Important declarations also reverse layer order: important styles in an earlier layer beat important styles in a later layer.

## 21.6 Cascade layers — @layer

Cascade layers allow developers to organize stylesheet priority explicitly.

```css
@layer reset, base, components, utilities;

@layer reset {
    * {
        box-sizing: border-box;
    }
}

@layer base {
    body {
        font-family: Arial, sans-serif;
    }
}

@layer components {
    .button {
        background: blue;
    }
}

@layer utilities {
    .bg-green {
        background: green;
    }
}
```

**Priority for normal declarations in this example, from lowest to highest:**

1. `reset`
2. `base`
3. `components`
4. `utilities`

Higher layers win for normal declarations in this example. Important declarations reverse layer priority. Normal unlayered author styles outrank normal layered author styles.

The layer order is declared by the first `@layer reset, base, components, utilities;` statement. Within normal author declarations, `utilities` has the highest priority even though its selector `.bg-green` has the same specificity as `.button`. That lets utility classes override component styles without `!important`. Unlayered normal author styles sit above all layered normal author styles, so avoid mixing unlayered and layered author styles unintentionally.

### How layers work

Each layer forms an ordered bucket in the cascade. Normal declarations in later layers beat earlier layers; important declarations reverse that order. Layer order is determined by first declaration, not by where each block appears later in the file. Nested layers are also supported using `@layer` inside another layer. Use layers for resets, base styles, themes, components and utilities so conflicts are resolved by architecture rather than specificity escalation.

## 21.7 Debugging CSS specificity

Using Chrome DevTools:

1. Right-click an element and select **Inspect**.
2. Open the **Styles** panel.
3. Identify crossed-out declarations.
4. Check which selector is winning.
5. Examine inherited properties.
6. Open the **Computed** panel to inspect final values.
7. Modify the responsible CSS rule instead of adding unnecessary overrides.

Crossed-out declarations show rules that matched but lost the cascade. The Styles panel lets you see the source file and line, toggle declarations, inspect specificity and hover the selector to see matching elements. Inherited rules appear in a separate section, and the Computed panel shows the resolved value plus which rule supplied it.

### Practical debugging workflow

- Ask whether the losing rule failed due to specificity, importance, layer order, inheritance or source order.
- Test temporarily by toggling declarations in DevTools.
- Reduce specificity rather than increasing it; remove IDs from styling selectors or move utilities into a later layer.
- Fix the root cause in source files, not by adding an `!important` override in DevTools.

## Mini-Project: Layered Component Theme

Build a button and link component using cascade layers so base, component and utility styles cooperate predictably.

### Requirements

- Declare layers in the order `reset`, `base`, `components`, `utilities`.
- Put box-sizing reset in `reset`, typography in `base`, button style in `components` and `.bg-green` utility in `utilities`.
- Demonstrate that adding `.bg-green` overrides the component button colour without `!important`.
- Include an inline/ID specificity comparison comment or test case showing why low-specificity classes are easier to override.
- Use a visible focus style.

### HTML

```html
<main class="demo">
    <h1>Cascade Layers</h1>
    <button class="button" type="button">Component Button</button>
    <button class="button bg-green" type="button">Utility Override</button>
    <p class="note">The utility layer wins with equal specificity.</p>
</main>
```

### CSS

```css
@layer reset, base, components, utilities;

@layer reset {
    *,
    *::before,
    *::after {
        box-sizing: border-box;
    }

    body {
        margin: 0;
    }
}

@layer base {
    body {
        min-height: 100vh;
        display: grid;
        place-items: center;
        padding: 24px;
        font-family: Arial, sans-serif;
        color: #0f172a;
        background: #f8fafc;
    }

    .demo {
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
        align-items: center;
        justify-content: center;
        max-width: 680px;
        padding: 32px;
        background: white;
        border: 1px solid #e2e8f0;
        border-radius: 20px;
    }

    .demo h1,
    .note {
        flex-basis: 100%;
        margin: 0;
    }

    .note {
        color: #475569;
    }
}

@layer components {
    .button {
        padding: 12px 20px;
        border: 0;
        border-radius: 10px;
        background: #2563eb;
        color: white;
        font: inherit;
        font-weight: 700;
        cursor: pointer;
    }

    .button:focus-visible {
        outline: 3px solid #60a5fa;
        outline-offset: 4px;
    }
}

@layer utilities {
    .bg-green {
        background: #059669;
    }
}
```

### Acceptance checklist

- [ ] Both buttons render and the second button is green.
- [ ] The green utility wins by layer order, not selector specificity or `!important`.
- [ ] Removing `utilities` from the layer declaration changes priority as expected.
- [ ] The component stays usable with keyboard focus visible.
- [ ] The learner can explain why the winning rule wins.

## Key Points to Remember

- The cascade decides which matching declaration wins for each element and property.
- Cascade order considers origin/importance, layers, specificity, scoping proximity and source order.
- Specificity is compared column by column as ID, class-like and type-like counts.
- `*` has zero specificity; element and pseudo-element selectors add type specificity.
- Classes, attributes and pseudo-classes outrank element selectors; IDs outrank classes.
- Inline styles normally beat ordinary author stylesheet declarations, but importance can change the result.
- Inheritance propagates mostly text properties; box properties usually do not inherit.
- CSS-wide keywords are `inherit`, `initial`, `unset`, `revert` and `revert-layer`.
- Source order breaks ties when priority is otherwise equal.
- `!important` overrides normal declarations but should be rare.
- `@layer` controls priority explicitly; later layers beat earlier layers for normal declarations, while important layers reverse order.
- Unlayered normal author styles outrank layered normal author styles.
- DevTools Styles and Computed panels reveal which rule wins and why.

## Common Mistakes

| Mistake | Correction |
| --- | --- |
| Adding `!important` to win a conflict | Reduce specificity or use layer order so the intended rule wins naturally |
| Using IDs for component styling | Use classes; reserve IDs for anchors and JavaScript hooks |
| Treating specificity as a decimal number | Compare the three columns column by column |
| Expecting `margin` or `background-color` to inherit | Set them explicitly on the child when needed |
| Forgetting that inline styles outrank normal author rules | Move reusable styles into classes; reserve inline styles for dynamic one-off values |
| Assuming unlayered styles lose to layered styles | Normal unlayered author styles outrank normal layered author styles |
| Forgetting important declarations reverse layer order | Place important overrides deliberately and document them |
| Reordering `@layer` names without checking consequences | Layer order is fixed by first declaration; plan it once |
| Fixing an override in DevTools without updating the source | Apply the root-cause fix in the CSS file |

## Practice Tasks

1. Calculate the specificity of `*`, `p`, `::before`, `.card`, `[type="text"]`, `:hover`, `#header`, `.card p` and `#header .nav a`.
2. Predict and test the source-order example with two `p` rules.
3. Build an inheritance demo where `body` sets `color` and `font-family` and a child overrides `color`.
4. Test all five CSS-wide keywords on a sample element.
5. Create a conflict between an ID selector and an `!important` class, then rewrite it without `!important`.
6. Build a four-layer stylesheet (`reset`, `base`, `components`, `utilities`) and verify layer priority.
7. Add an important utility rule to observe reversed layer priority.
8. Mix layered and unlayered rules and explain which wins for normal declarations.
9. Use Chrome DevTools to find a crossed-out declaration and identify the winning selector.
10. Complete the Layered Component Theme mini project.

## Interview Questions

**1. What is the CSS cascade?**  
The cascade is the algorithm that resolves competing CSS declarations by considering origin and importance, cascade layers, specificity, scoping proximity and source order.

**2. What is specificity?**  
Specificity is the priority of a selector within a cascade context, compared across ID, class-like and type-like columns.

**3. How is specificity calculated for `.card p` and `#header .nav a`?**  
`.card p` is `0-1-1` (one class, one type); `#header .nav a` is `1-1-1` (one ID, one class, one type).

**4. What is the specificity of `*` and `::before`?**  
`*` is `0-0-0`; `::before` is `0-0-1` because it is a pseudo-element.

**5. What is the difference between inheritance and the cascade?**  
The cascade selects between competing declarations on the same element. Inheritance passes a parent's computed value to a child when the child has no declared value for an inherited property.

**6. Name five inherited and five non-inherited properties.**  
Inherited: `color`, `font-family`, `font-size`, `font-weight`, `line-height`, `text-align`. Non-inherited: `margin`, `padding`, `border`, `width`, `height`, `background-color`.

**7. What is the difference between `initial`, `inherit`, `unset` and `revert`?**  
`initial` uses the property's initial value, `inherit` uses the parent's computed value, `unset` chooses inherited or initial behaviour based on the property, and `revert` rolls back to a lower cascade origin.

**8. Why does source order matter?**  
When matching declarations have equal cascade priority and specificity, the later declaration in source order wins.

**9. How does `!important` affect the cascade?**  
It moves a declaration into the important importance level, letting it beat normal declarations of higher specificity. It should be used sparingly because it complicates maintenance.

**10. What are cascade layers and how does their priority work?**  
`@layer` groups styles into ordered layers. For normal declarations, later layers win; for important declarations, earlier layers win. Normal unlayered author styles outrank normal layered author styles.

## Quick Revision Checklist

- [ ] I can list the factors the cascade considers.
- [ ] I can calculate specificity for ID, class, attribute, pseudo-class, element and pseudo-element selectors.
- [ ] I can compare specificity column by column.
- [ ] I can explain inheritance and identify common inherited properties.
- [ ] I can use `inherit`, `initial`, `unset`, `revert` and `revert-layer`.
- [ ] I can explain source order as a tie-breaker.
- [ ] I can explain why `!important` should be rare.
- [ ] I can declare and reason about `@layer` priority, including unlayered styles.
- [ ] I can debug a winning or losing rule using Chrome DevTools.
- [ ] I completed the Layered Component Theme mini project.
