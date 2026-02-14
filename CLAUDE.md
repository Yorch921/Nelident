# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

NELIDENT is a single-page marketing website for "Clínica Dental Nelident", a Spanish-speaking dental clinic. Built with React 19 + Vite 7, it uses Tailwind CSS 4 for styling.

## Commands

```bash
npm run dev       # Start dev server with HMR (localhost:5173)
npm run build     # Production build to /dist
npm run lint      # Run ESLint
npm run preview   # Preview production build locally
```

No test framework is configured.

## Architecture

The app is a static SPA with no routing or state management:

```
src/
├── main.jsx          # Entry point (StrictMode)
├── App.jsx           # Root — renders <Home />
├── index.css         # Tailwind + custom theme variables
└── components/
    └── Home.jsx      # Entire site content (single monolithic component)
```

All site content lives in `Home.jsx`, structured as sequential sections: Nav → Hero → About → Highlights → Stats → Footer.

## Styling

- **Tailwind CSS v4** via `@tailwindcss/vite` — no `tailwind.config.js`, configured entirely in `src/index.css` using `@theme` block.
- Custom theme tokens defined in `src/index.css`:
  - `--color-primary`: `#d4b494` (gold/beige accent)
  - `--color-bg-light`: `#fcfaf7`
  - `--color-bg-dark`: `#1a1714`
  - `--color-neutral-dark`: `#241f1b`
  - `--color-neutral-card`: `#2a2520`
- Custom utility class `.glass-effect` (backdrop blur + translucent bg) defined in `src/index.css`.
- Fonts: Inter (Google Fonts, weights 300–900) + Material Symbols Outlined for icons.

## Assets

Images are in `src/assets/` (Logo.jpg, "Sala de espera.jpg", "Neli trabajando.jpg", "Fachada.jpg"). Note the filenames contain spaces.

## ESLint

Uses ESLint 9 flat config format (`eslint.config.js`). Extends `js/recommended`, `react-hooks/recommended`, and `react-refresh`. Ignores `/dist`.
