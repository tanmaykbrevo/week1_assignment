# Nested Accordion — Week 1 Assignment

An infinitely-nestable accordion component built with React, demonstrating core React best practices around performance, rendering, and component design.

## Live Demo

> Run locally with `npm run dev` and open [http://localhost:5173](http://localhost:5173)

## Features

- Infinitely recursive nesting — any node can have children, which can have children, etc.
- Lazy-loaded `Accordion` component via `React.lazy` + `Suspense` for smaller initial bundle
- `React.memo` prevents unnecessary re-renders of unchanged accordion items
- Stable `toggle` reference via `useCallback` with functional `setState` (no stale closure)
- `Set`-based open-state tracking for O(1) `has` / `add` / `delete` operations
- Accessible markup — `aria-expanded`, `aria-controls`, `role="region"` on each panel
- CSS custom property `--depth` drives indentation without JS layout logic

## Project Structure

```
src/
├── components/
│   ├── Accordion.jsx       # Container — maps top-level data to AccordionItem
│   └── AccordionItem.jsx   # Recursive item — renders itself and its children
├── hooks/
│   └── useAccordion.js     # Encapsulates open/close state and toggle logic
├── data/
│   └── accordionData.js    # Sample nested dataset
├── App.jsx                 # Root — lazy-loads Accordion, provides Suspense boundary
├── App.css                 # Component styles
└── index.css               # Global / reset styles
```

## React Best Practices Applied

| Practice | Where |
|---|---|
| `React.lazy` + dynamic import for code splitting | `App.jsx` |
| Hoisted static JSX (allocated once, not per render) | `App.jsx`, `Accordion.jsx`, `AccordionItem.jsx` |
| `React.memo` to skip re-renders | `AccordionItem.jsx` |
| `useCallback` with functional `setState` for stable refs | `useAccordion.js` |
| `Set` for O(1) state lookups instead of `Array.includes` | `useAccordion.js` |
| Lazy state initialiser (`useState(fn)`) | `useAccordion.js` |
| Derived state computed during render, no `useEffect` | `Accordion.jsx` |
| Early returns for invalid/empty inputs | `Accordion.jsx`, `AccordionItem.jsx` |
| Ternary over `&&` for conditional rendering | `AccordionItem.jsx` |
| Stable `key` from data ID, not array index | `Accordion.jsx`, `AccordionItem.jsx` |

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Tech Stack

- [React 19](https://react.dev/)
- [Vite 7](https://vite.dev/)
- ESLint with `eslint-plugin-react-hooks` and `eslint-plugin-react-refresh`
