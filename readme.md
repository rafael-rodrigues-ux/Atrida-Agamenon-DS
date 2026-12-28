# Atrida Design System

Brand and UI foundations for **Atrida Digital**: a digital design agency. The
system is built around a single vivid brand color (Atrida Magenta) and a single
typeface (Hanken Grotesk), applied across stationery, website and social media.

**Source:** distilled from the Atrida color/brand guide built in this workspace
(`Paleta Atrida.dc.html`). Logo provided by the client as a PNG lockup; a
light-wordmark variant and a symbol-only mark were derived from it.

---

## CONTENT FUNDAMENTALS

> Reference only. For any public text, `01_Empresa/voz-e-regras.md` prevails, and
> the example phrases below are not to be used.

- **Language:** Brazilian Portuguese. Copy is confident and benefit-led, short
  sentences. Examples: "Design digital com impacto.",
  "Criamos marcas que não passam despercebidas.", "Marcas que se destacam."
- **Voice:** "nós" (we) speaking to "você" (you): warm, direct, professional.
  Aspirational but never hypey.
- **Casing:** Headlines and product copy in sentence case. Small labels /
  eyebrows in UPPERCASE with wide tracking (e.g. "AGÊNCIA DE DESIGN DIGITAL",
  "NOVO CASE", "01 · PAPELARIA").
- **Emoji:** Not used. The brand's expressiveness comes from color and type,
  not emoji.
- **Numerals / spec labels:** Technical labels (hex codes, section numbers) are
  set in the same Hanken family with letter-spacing: there is no monospace face.

## VISUAL FOUNDATIONS

- **Color:** One hero color: **Atrida Magenta `#E346FF`**. Because it is light
  (~2.4:1 on white) the **700 shade `#9A17B0`** is the accessible tone for text
  and links on white; buttons that carry white text use **`#C41FE0`**. A cool
  neutral gray ramp (slightly violet-tinted) handles text/surfaces/borders, on
  **Ink `#17171F`** and **Porcelain `#F7F5FA`** anchors.
- **States:** Bright, accessible-on-white: Success `#17B877`, Warning `#F0A81E`,
  Danger `#FB3A57`, each with a full 50–800 tint/shade scale.
- **Accents:** Six expressive colors for charts and highlights: Chartreuse,
  Rose, Iris, Ember, Emerald, Cyan.
- **Gradients:** Signal (magenta→plum), Aurora (magenta→violet), Nightfall
  (violet→ink). Used for full-bleed social posts and decorative glows.
- **Type:** **Hanken Grotesk** only. Display/Bold 700 with tight tracking
  (−3%) for hero lines; Semibold 600 headings; Regular 400 body at 16/1.6.
  Uppercase tracked labels at 12px/0.1em.
- **Themes:** Light is the default. Set `data-theme="dark"` on `<html>` or on any
  block for the dark theme, which is the one the website uses. Components only
  read semantic tokens, so they adapt without extra classes.
- **Backgrounds:** White in light, near-black `#111013` in dark. Magenta 700 is
  used for full-color hero areas; use the `inverse` button there.
- **Cards:** `--card` fill with a 1px `--border` and `--radius-surface` corners.
  Shadows are soft and low: the system leans on borders, not heavy elevation.
- **Corner radii:** `--radius-control` (buttons, fields, tags) and
  `--radius-surface` (cards, tables) are both 9px. Pills are reserved for badges,
  switches and floating buttons. Raw scale: 7/9/14/16/20px.
- **Focus:** 3px outline in `--focus`, offset 3px, on every interactive element.
- **Motion:** Subtle. Standard ease `cubic-bezier(0.22,0.61,0.36,1)`, ~120–200ms.
  Hover darkens ~6%; press scales to 0.97. No bounces.
- **Imagery vibe:** Bold, saturated, cool-leaning; magenta as the recurring
  signature over neutral photography.

## ICONOGRAPHY

The provided materials contain **no icon set**: the brand expresses itself
through color, type and the logo mark rather than iconography. No icon font,
SVG sprite, unicode glyphs or emoji were found in the source. If a build needs
icons, substitute **Lucide** (CDN) for its clean, geometric, medium-weight
stroke that matches Hanken's humanist geometry, and flag the substitution.
Do not hand-draw icons.

## Logo

- `assets/atrida-logo.svg`: vector source of the primary lockup.
- `assets/atrida-logo.png`: primary horizontal lockup (magenta mark + dark
  wordmark). Use on light backgrounds.
- `assets/atrida-logo-light.png`: light-wordmark variant for dark/ink surfaces
  (derived from the primary by recoloring the wordmark).
- `assets/atrida-mark.png`: symbol only (the circular "a" mark).

---

## Index

- `styles.css`: global entry point (link this). Imports tokens and components.
- `tokens.json`: **source of the tokens**, light and dark. Compiled to `tokens.css`.
- `tokens.css`: generated, do not edit.
- `tokens/`: Hanken Grotesk import and type scale, text styles, gradients, motion.
- `components/components.css`: styles of every component (`ag-` classes).
- `components/core/`: Button, Badge, Tag, Input, Card, Switch.
- `components/patterns/`: PlanCard, ComparisonTable, CheckList, Accordion.
- `components/index.js`: React exports.
- `figma.map.json`: which Figma node corresponds to each component and collection.
- `guidelines/`: foundation specimen cards (Colors, Type, Brand).
- `assets/`: logo lockups and mark.
- `SKILL.md`: Agent-Skills manifest.

Each component has a React file, types (`.d.ts`) and usage notes (`.prompt.md`).
The static site can use the same classes in plain HTML, with no React. See
`components/core/core.card.html` and `components/patterns/patterns.card.html`.

## Changing tokens

1. Edit `tokens.json`.
2. Run `node scripts/build-tokens.mjs` (`--check` only verifies).
3. Update the matching variable in Figma.

## Figma

File: https://www.figma.com/design/bmZI0h6DGTQoDq9377edg9/Agamenon-DS

- Variables: each one carries its CSS name in the code syntax field, so Dev Mode
  shows `var(--primary)`. The Color collection has Light and Dark modes.
- Components: each one links to its source file here, and `figma.map.json` holds
  the reverse link. Update both when adding or renaming a component.
- There is no automatic sync. Code Connect requires a Figma Organization or
  Enterprise plan.
