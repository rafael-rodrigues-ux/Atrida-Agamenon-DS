// Gera tokens.css a partir de tokens.json.
//   node scripts/build-tokens.mjs           grava tokens.css
//   node scripts/build-tokens.mjs --check   falha se tokens.css estiver desatualizado
import { readFileSync, writeFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
const tokens = JSON.parse(readFileSync(new URL("tokens.json", root), "utf8"));
const known = new Set();
const entries = (group) => Object.entries(group).filter(([k]) => !k.startsWith("$"));

for (const [family, scale] of entries(tokens.primitives)) for (const [step] of entries(scale)) known.add(`${family}-${step}`);
for (const group of ["space", "radius"]) for (const [name] of entries(tokens[group])) known.add(`${group}-${name}`);

// "{magenta.500}" vira var(--magenta-500); os demais valores passam sem alteração.
const css = (value) =>
  value.replace(/^\{([^}]+)\}$/, (_, path) => {
    const name = path.replaceAll(".", "-");
    if (!known.has(name)) throw new Error(`Referência inexistente em tokens.json: {${path}}`);
    return `var(--${name})`;
  });
const line = (name, value) => `  --${name}: ${css(value)};`;

const primitives = entries(tokens.primitives).flatMap(([family, scale]) =>
  entries(scale).map(([step, t]) => line(`${family}-${step}`, t.$value)));
const scales = ["space", "radius", "font", "shadow"].flatMap((group) =>
  entries(tokens[group]).map(([name, t]) => line(`${group}-${name}`, t.$value)));
const theme = (mode) => [
  `  color-scheme: ${mode};`,
  ...entries(tokens.color).map(([name, t]) => line(name, (mode === "dark" && t.$extensions?.mode?.dark) || t.$value)),
  "  --border-color: var(--border);",
];

const out = `/* Agamenon DS: gerado a partir de tokens.json por scripts/build-tokens.mjs. Não editar. */
:root {
${[...primitives, ...scales].join("\n")}
}
:root, [data-theme="light"] {
${theme("light").join("\n")}
}
[data-theme="dark"] {
${theme("dark").join("\n")}
}
`;

const target = new URL("tokens.css", root);
if (process.argv.includes("--check")) {
  let current = "";
  try { current = readFileSync(target, "utf8"); } catch {}
  if (current !== out) {
    console.error("tokens.css desatualizado. Rodar: node scripts/build-tokens.mjs");
    process.exit(1);
  }
  console.log("tokens.css em dia.");
} else {
  writeFileSync(target, out);
  console.log("tokens.css gerado.");
}
