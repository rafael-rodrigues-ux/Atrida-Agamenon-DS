A binary on/off toggle. Track fills with magenta when on.

```jsx
const [on, setOn] = React.useState(false);
<Switch aria-label="Receber avisos" checked={on} onChange={setOn} />
```

Controlled: pass `checked` and handle `onChange(next)`. Always give it an accessible name. Supports `disabled`.
