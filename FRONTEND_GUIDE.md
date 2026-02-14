# Nelident — Guía de Estética Frontend

Referencia visual completa para mantener coherencia en todas las páginas del proyecto.

---

## Stack técnico

| Tecnología | Versión | Notas |
|---|---|---|
| React | 19 | Componentes funcionales + hooks |
| Vite | 7 | Bundler |
| Tailwind CSS | v4 | Sin `tailwind.config.js`; tokens vía `@theme` en `index.css` |
| lucide-react | latest | Iconos SVG inline. `strokeWidth={1.5}` por defecto |
| Inter (Google Fonts) | — | Única fuente del proyecto |

---

## Paleta de colores

Definidos en `src/index.css` dentro de `@theme`. Uso en Tailwind como `bg-primary`, `text-background-dark`, etc.

| Token | Hex | Uso |
|---|---|---|
| `--color-primary` | `#d4b494` | Dorado cálido. Acentos, CTAs, iconos, hovers, líneas decorativas |
| `--color-background-dark` | `#1a1714` | Fondo oscuro principal de la página |
| `--color-background-light` | `#fcfaf7` | Fondo claro (modo light / alternativo) |
| `--color-neutral-dark` | `#241f1b` | Secciones alternas oscuras |
| `--color-neutral-card` | `#2a2520` | Fondo de tarjetas y paneles elevados |

### Colores de texto frecuentes (Tailwind slate)

| Clase | Uso |
|---|---|
| `text-white` | Titulares y texto protagonista |
| `text-slate-300` / `text-slate-400` | Texto secundario, párrafos |
| `text-slate-500` | Texto terciario, pie de página, metainformación |
| `text-primary` | Énfasis dorado dentro de texto |

### Transparencias del primary (`#d4b494 = rgb(212, 180, 148)`)

Usadas frecuentemente como overlays y bordes sutiles:

```
rgba(212, 180, 148, 0.06)  → borde muy sutil (topbar)
rgba(212, 180, 148, 0.07)  → borde header normal
rgba(212, 180, 148, 0.10)  → borde header scrolled
rgba(212, 180, 148, 0.20)  → sombra suave (botones)
rgba(212, 180, 148, 0.30)  → sombra hover (botones)
bg-primary/5               → overlay de sección (Tailwind opacity modifier)
bg-primary/10              → fondo de icono en tarjeta
bg-primary/40              → borde hover de tarjeta
```

---

## Tipografía

- **Fuente única:** Inter (Google Fonts, pesos 300–900)
- **Aplicada globalmente:** `body { font-family: var(--font-display); }`

### Escala tipográfica usada

| Rol | Clases Tailwind |
|---|---|
| Hero H1 | `text-5xl md:text-7xl font-black leading-tight tracking-tight` |
| Titular de sección H2 | `text-4xl md:text-5xl font-black tracking-tight` |
| Titular de sección H2 (normal) | `text-4xl font-black tracking-tight` |
| Eyebrow / label | `text-sm font-bold uppercase tracking-widest text-primary` |
| Título de tarjeta H4 | `text-xl font-bold text-white` |
| Párrafo principal | `text-lg md:text-xl text-slate-300 leading-relaxed` |
| Párrafo normal | `text-slate-400 leading-relaxed` |
| Párrafo pequeño / meta | `text-sm text-slate-400/500 leading-relaxed` |
| Estadística grande | `text-6xl font-black text-primary tracking-tighter` |

---

## Layout y espaciado

- **Contenedor máximo:** `max-w-7xl mx-auto px-6`
- **Padding vertical de sección grande:** `py-24`
- **Padding vertical de sección media:** `py-20`
- **Grid de 4 columnas (desktop):** `grid md:grid-cols-2 lg:grid-cols-4 gap-6`
- **Grid de 2 columnas (desktop):** `grid lg:grid-cols-2 gap-16 items-center`
- **Grid de 3 columnas:** `grid grid-cols-1 md:grid-cols-3 gap-12`

---

## Estructura fija de la página (z-index)

```
z-60  → Topbar  (top: 0,  h-9 = 36px)
z-50  → Header  (top: 36px = top-9,  h-20 = 80px)
z-20  → Contenido hero superpuesto
z-10  → Overlay de gradiente hero
z-0   → Imagen de fondo hero
```

La primera sección de contenido visible debe usar `pt-[116px]` (36 + 80) para no quedar tapada.

---

## Componentes CSS personalizados (`src/index.css`)

### `.topbar`
Banda delgada (h-9) sobre el header. Fondo casi negro, borde dorado muy tenue.
```css
background: rgba(6, 5, 4, 0.98);
border-bottom: 1px solid rgba(212, 180, 148, 0.06);
font-size: 0.72rem;
```

### `.header-main` / `.header-scrolled`
Header con gradiente oscuro cálido. Al hacer scroll (`window.scrollY > 20`) se añade la clase `.header-scrolled` que lo vuelve más opaco.

### `.nav-link`
Enlace de navegación con subrayado animado desde el centro (`::after` con `scaleX`).
- Color base: `rgba(252,250,247, 0.72)`
- Hover: `#d4b494` + ligero `letter-spacing` expansion

### `.header-cta`
Botón CTA principal. Fondo `#d4b494`, texto oscuro. Hover: `translateY(-2px)` + sombra dorada.
- Reutilizable en cualquier sección como botón primario

### `.card-feature`
Tarjeta con entrada animada `fadeInUp` (opacity 0 → 1 + translateY 22px → 0).
- Delays escalonados via `nth-child`: 0.08s, 0.20s, 0.32s, 0.44s
- Hover: `translateY(-6px)` + sombra profunda

### `.card-icon`
Contenedor de icono dentro de `.card-feature`. Hover del padre aplica `scale(1.12)` con spring easing `cubic-bezier(0.34, 1.56, 0.64, 1)`.

### `.stat-item`
Igual que `.card-feature` pero para estadísticas. Delays: 0.10s, 0.26s, 0.42s.
- Hover: `translateY(-5px)`

### `.stat-number`
Pulso suave infinito (`statGlow`): opacity 0.8 ↔ 1 cada 3.5s.

---

## Patrones de sección

### Sección oscura alternada
```jsx
<section className="py-24 bg-neutral-dark/30 border-y border-white/5">
```

### Sección con overlay dorado sutil
```jsx
<section className="py-24 relative overflow-hidden">
  <div className="absolute inset-0 bg-primary/5 pointer-events-none"></div>
  <div className="relative z-10 ...">
```

### Eyebrow + título de sección
```jsx
<h3 className="text-primary font-bold uppercase tracking-widest text-sm mb-4">
  Subtítulo
</h3>
<h2 className="text-4xl font-black text-white mb-16 tracking-tight">
  Título principal
</h2>
```

### Tarjeta oscura estándar
```jsx
<div className="p-8 bg-neutral-card rounded-xl border border-white/5 hover:border-primary/40 group card-feature">
```

### Separador dorado decorativo (bajo estadísticas)
```jsx
<div className="h-1 w-12 bg-primary mx-auto rounded-full mt-4"></div>
```

### Borde interior sutil entre bloques
```jsx
<div className="border-t border-white/5">
```

---

## Iconos (lucide-react)

| Parámetro | Valor | Contexto |
|---|---|---|
| `strokeWidth` | `1.5` | Siempre. El default (2) es demasiado pesado sobre fondos oscuros |
| `size` en párrafo / topbar | `13–14` | Dentro de texto pequeño |
| `size` inline con texto | `18–22` | Junto a texto de cuerpo |
| `size` en tarjeta (icono destacado) | `28` | Contenedor `size-14` (56px); ratio 50% |
| `className` icono en tarjeta | `text-primary group-hover:text-background-dark` | Invierte color al hacer hover sobre la tarjeta |
| `className` icono inline | `shrink-0 text-primary` | `shrink-0` evita compresión en flex layouts |

---

## Animaciones y transiciones

### Curvas de easing usadas

| Curva | Uso |
|---|---|
| `cubic-bezier(0.25, 0.46, 0.45, 0.94)` | Transiciones de header, nav links |
| `cubic-bezier(0.22, 1, 0.36, 1)` | Entrada de tarjetas (fadeInUp) |
| `cubic-bezier(0.34, 1.56, 0.64, 1)` | Escala de icono en tarjeta (efecto spring) |

### `fadeInUp` (keyframe global)
```css
from { opacity: 0; transform: translateY(22px); }
to   { opacity: 1; transform: translateY(0); }
```
Aplicar con `animation: fadeInUp 0.55s ... forwards` sobre elemento con `opacity: 0` inicial.

### Count-up en scroll (patrón JS)
```js
// IntersectionObserver con threshold: 0.35
// requestAnimationFrame con easeOutQuad (t * (2 - t))
// Duración: 1100ms
const ease = t * (2 - t);
```

### Hover estándar de botón/enlace
```
transition-colors   → cambios de color (text, background)
transition-all      → cuando hay múltiples propiedades simples
transform + box-shadow → micromovimiento translateY(-2px) para CTAs
```

---

## Redes sociales (footer y topbar)

| Red | Implementación | Tamaño footer | Tamaño topbar |
|---|---|---|---|
| Instagram | SVG inline `fill="currentColor"` | `size-5` | `size-3.5` |
| Email | `<Mail>` lucide-react | `size={20}` | `size={14}` |
| Teléfono | `<Phone>` lucide-react | `size={20}` | `size={14}` |

Color base: `text-slate-400` · Hover: `text-primary` · Transición: `transition-colors`

---

## Checklist para una nueva página

- [ ] Importar `src/index.css` (ya cargado globalmente via `main.jsx`)
- [ ] Envolver el contenido en `<div className="bg-background-light dark:bg-background-dark antialiased overflow-x-hidden">`
- [ ] Primer `<section>` con `pt-[116px]` si la página comparte topbar + header fijo
- [ ] Usar `max-w-7xl mx-auto px-6` como contenedor interior
- [ ] Titulares con eyebrow en `text-primary uppercase tracking-widest`
- [ ] Botón primario: clase `header-cta` o patrón `bg-primary text-background-dark font-extrabold`
- [ ] Botón secundario: `border border-white/20 hover:bg-white/10 text-white`
- [ ] Iconos lucide-react con `strokeWidth={1.5}`
- [ ] Bordes entre secciones: `border-y border-white/5`
