# Atrida Design System

Brand and UI foundations for **Atrida Digital** — a digital design agency. The
system is built around a single vivid brand color (Atrida Magenta) and a single
typeface (Hanken Grotesk), applied across stationery, website and social media.

**Source:** distilled from the Atrida color/brand guide built in this workspace
(`Paleta Atrida.dc.html`). Logo provided by the client as a PNG lockup; a
light-wordmark variant and a symbol-only mark were derived from it.

---

## CONTENT FUNDAMENTALS

- **Language:** Brazilian Portuguese. Copy is confident and benefit-led, short
  sentences, occasional em-dash asides. Examples: "Design digital com impacto.",
  "Criamos marcas que não passam despercebidas.", "Marcas que se destacam."
- **Voice:** "nós" (we) speaking to "você" (you) — warm, direct, professional.
  Aspirational but never hypey.
- **Casing:** Headlines and product copy in sentence case. Small labels /
  eyebrows in UPPERCASE with wide tracking (e.g. "AGÊNCIA DE DESIGN DIGITAL",
  "NOVO CASE", "01 · PAPELARIA").
- **Emoji:** Not used. The brand's expressiveness comes from color and type,
  not emoji.
- **Numerals / spec labels:** Technical labels (hex codes, section numbers) are
  set in the same Hanken family with letter-spacing — there is no monospace face.

## VISUAL FOUNDATIONS

- **Color:** One hero color — **Atrida Magenta `#E346FF`**. Because it is light
  (~2.4:1 on white) the **700 shade `#9A17B0`** is the accessible tone for text
  and links on white; buttons that carry white text use **`#C41FE0`**. A cool
  neutral gray ramp (slightly violet-tinted) handles text/surfaces/borders, on
  **Ink `#17171F`** and **Porcelain `#F7F5FA`** anchors.
- **States:** Bright, accessible-on-white — Success `#17B877`, Warning `#F0A81E`,
  Danger `#FB3A57`, each with a full 50–800 tint/shade scale.
- **Accents:** Six expressive colors for charts and highlights — Chartreuse,
  Rose, Iris, Ember, Emerald, Cyan.
- **Gradients:** Signal (magenta→plum), Aurora (magenta→violet), Nightfall
  (violet→ink). Used for full-bleed social posts and decorative glows.
- **Type:** **Hanken Grotesk** only. Display/Bold 700 with tight tracking
  (−3%) for hero lines; Semibold 600 headings; Regular 400 body at 16/1.6.
  Uppercase tracked labels at 12px/0.1em.
- **Backgrounds:** Predominantly white (the website is white-first). Dark
  surfaces use Ink. Decorative radial magenta glows and gradient fields appear
  behind hero content and on social tiles.
- **Cards:** White with a 1px `--border` (#ECE9F0) and 16–20px radius. Shadows
  are soft and low — the system leans on borders, not heavy elevation.
- **Corner radii:** 7/9/14/16/20px scale; pills (100px) for buttons, badges,
  tags and switches.
- **Motion:** Subtle. Standard ease `cubic-bezier(0.22,0.61,0.36,1)`, ~120–200ms.
  Hover darkens ~6%; press scales to 0.97. No bounces.
- **Imagery vibe:** Bold, saturated, cool-leaning; magenta as the recurring
  signature over neutral photography.

## ICONOGRAPHY

The provided materials contain **no icon set** — the brand expresses itself
through color, type and the logo mark rather than iconography. No icon font,
SVG sprite, unicode glyphs or emoji were found in the source. If a build needs
icons, substitute **Lucide** (CDN) for its clean, geometric, medium-weight
stroke that matches Hanken's humanist geometry, and flag the substitution.
Do not hand-draw icons.

## Logo

- `assets/atrida-logo.png` — primary horizontal lockup (magenta mark + dark
  wordmark). Use on light backgrounds.
- `assets/atrida-logo-light.png` — light-wordmark variant for dark/ink surfaces
  (derived from the primary by recoloring the wordmark).
- `assets/atrida-mark.png` — symbol only (the circular "a" mark).

---

## Index

- `styles.css` — global entry point (link this). `@import`s all tokens.
- `tokens/colors.css` — magenta scale, neutrals, semantic tokens, state scales,
  accents, gradients.
- `tokens/typography.css` — Hanken Grotesk import, family/weight/scale vars.
- `tokens/effects.css` — radii, spacing, borders, shadows, motion.
- `guidelines/` — foundation specimen cards (Colors, Type, Brand).
- `components/core/` — Button, Badge, Tag, Input, Card, Switch (+ `.d.ts`,
  `.prompt.md`, and `core.card.html` showcase).
- `assets/` — logo lockups and mark.
- `SKILL.md` — Agent-Skills manifest for downloading/using this system.

### Components
Button · Badge · Tag · Input · Card · Switch (all in `components/core/`).

### Intentional additions
None invented beyond a standard from-scratch primitive set — the source was a
brand/color guide with no component inventory, so a minimal, brand-styled core
set was authored.
