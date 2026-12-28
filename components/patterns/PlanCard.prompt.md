A plan with its deliverables, price and call to action. Place cards in a grid with equal heights: prices and buttons align at the bottom.

```jsx
<PlanCard
  name="Crescimento"
  base="Tudo do Entrada, mais:"
  groups={[{ items: ["Chatbot no WhatsApp", "Integração com o CRM que a sua empresa já usa"] }]}
  price="Sob consulta, após o diagnóstico"
  action={{ label: "Falar sobre o meu caso", href: "/diagnostico/" }}
/>
```

Mark a single plan as `featured`. Prices come only from `01_Empresa/precos.md`; never invent one.
