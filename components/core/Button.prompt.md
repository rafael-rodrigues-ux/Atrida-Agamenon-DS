Action button. Use `href` for navigation and `onClick` for actions.

```jsx
<Button href="/diagnostico/">Pedir diagnóstico gratuito</Button>
<Button variant="secondary" onClick={open}>Falar sobre o meu caso</Button>
```

```html
<a class="ag-btn ag-btn--primary" href="/diagnostico/">Pedir diagnóstico gratuito</a>
```

Variants: `primary` (magenta fill), `secondary` (outline), `ghost` (text only), `inverse` (dark fill, for magenta areas). Sizes `sm | md | lg`. Supports `disabled` and `block`. Corners use `--radius-control` (9px).
