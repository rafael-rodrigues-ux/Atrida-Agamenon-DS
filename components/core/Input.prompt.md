A labelled single-line text field. Focus ring uses the brand magenta; errors turn it red.

```jsx
<Input label="Email" placeholder="voce@empresa.com" />
<Input label="Email" error="Email inválido" defaultValue="abc" />
```

Passes through all native `<input>` props (type, value, onChange, placeholder…). Provide `error` to show the red state and message.
