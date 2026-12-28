Compares deliverables across plans. Checks carry hidden text for screen readers; the region scrolls sideways on mobile and is keyboard focusable.

```jsx
<ComparisonTable
  label="Comparativo dos planos"
  rowHeader="Entregável"
  columns={["Entrada", "Crescimento", "Completo"]}
  highlight={0}
  rows={[{ label: "Chatbot no WhatsApp", values: ["Adicional", true, true] }]}
/>
```
