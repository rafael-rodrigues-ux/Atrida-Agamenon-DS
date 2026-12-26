A binary on/off toggle. Track fills with brand magenta when on.

```jsx
const [on, setOn] = React.useState(false);
<Switch checked={on} onChange={setOn} />
```

Controlled: pass `checked` and handle `onChange(next)`. Supports `disabled`.
