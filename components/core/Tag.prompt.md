A chip for filters, categories or entered values.

```jsx
<Tag onRemove={() => drop(id)} removeLabel="Remover Branding">Branding</Tag>
<Tag excluded>Domínio e hospedagem</Tag>
```

A trailing × removes the item. A leading × (`excluded`) means "not included" and is decorative: the heading above the list must say so in words. Corners use `--radius-control` (9px).
