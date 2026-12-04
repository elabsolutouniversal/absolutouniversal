# Guía de tipografía — Sistema SATHYA

El sitio usa tres fuentes de Google cargadas con `next/font` en `src/app/layout.tsx`.
No hay cursiva global: el texto es recto y la cursiva se aplica solo donde se indica.

| Uso | Fuente | Clase de Tailwind | Variable CSS |
| --- | --- | --- | --- |
| Títulos (mayúsculas clásicas) | Cinzel 400, 500 y 600 | `font-display` | `--font-cinzel` |
| Subtítulos, citas y frases (en cursiva); títulos de tarjetas de servicios y de "Nuestros Servicios" (recta, 600) | Cormorant Garamond 400–600, normal e itálica | `font-accent italic` · `font-accent font-semibold` | `--font-cormorant` |
| Texto corrido, botones y formularios | EB Garamond 400, 500 y 600, sin cursiva | `font-body` (es la fuente por defecto) | `--font-eb-garamond` |

Se cargan solo los pesos y estilos que se usan. Las tres son fuentes variables: cada estilo es un
archivo, así que agregar un estilo nuevo (p. ej. EB Garamond en cursiva) añade una descarga; agregar un peso, no.

Los tokens están en el bloque `@theme` de `src/app/globals.css` y la base del sitio
(EB Garamond, color tinta `#2A1240`, fondo marfil `#FCF9F4`) en su `@layer base`.

## Cuándo usar cada una

- **Cinzel (`font-display`)**: `h1`–`h3`, nombres de servicios, etiquetas como «ETAPA 1»,
  antetítulos en mayúsculas espaciadas (`text-xs tracking-[0.35em] uppercase`).
  Sobre fondo oscuro, combínala con `.text-gold-gradient`; sobre crema, con `text-ink`.
- **Cormorant Garamond (`font-accent italic`)**: subtítulos de sección, frases inspiradoras,
  citas y testimonios destacados. No la uses para párrafos largos.
- **EB Garamond (por defecto)**: todo lo demás. No hace falta clase.

## Ejemplos

```tsx
// Título de sección con subtítulo: usa el componente, ya aplica las fuentes
<SectionTitle eyebrow="Testimonios" title="Experiencias que transforman vidas" subtitle="…" />

// Título dorado sobre fondo oscuro
<h2 className="font-display text-gold-gradient text-4xl">MÉTODO SATHYA</h2>

// Subtítulo en cursiva elegante
<p className="font-accent italic text-2xl text-lavender-soft">Sanación Transpersonal Holística y Akasha</p>

// Texto corrido (sin clase de fuente)
<p className="text-ink-soft leading-relaxed">…</p>
```

## Componentes que ya resuelven la tipografía

En `src/components/sathya` (`import { … } from '@/components/sathya'`):
`PageHero`, `SectionTitle`, `Section`, `Button` / `BookingButton`, `ServiceCard`, `StageCard`,
`Ribbon`, `TrustItem`, `CheckList`, `Disclosure`, `Divider`. Úsalos antes de escribir estilos a mano.

## Notas

- Las clases de utilidad del sistema (`.btn-sathya`, `.card-gold`, `.card-gold-dark`,
  `.bg-cosmic`, `.bg-cream-paper`, `.text-gold-gradient`, `.input-sathya`, `.frame-gold`)
  están en `src/styles/sathya.css`.
- En CSS propio no uses `var(--font-body)` ni `var(--font-display)`: Tailwind no las publica
  (`@theme inline`). Usa las variables de `next/font` (`var(--font-eb-garamond)`, etc.).
- Las animaciones respetan `prefers-reduced-motion`.
