# Flowboard

A polished, Linear-style task board built with React + TypeScript to demonstrate product-engineering craft: layout fidelity, real state behaviour, keyboard workflows and responsive design.

**Live demo:** https://flowboard-demo-delta.vercel.app

## Features

- **Board with 4 workflow columns** — Backlog, In Progress, In Review, Done
- **Drag and drop** cards between columns (HTML5 drag events with drop highlighting)
- **Create / edit / delete tasks** in a modal editor (⌘↵ to save, Esc to close)
- **Search** across titles, labels and descriptions — press `/` anywhere
- **Priority filter** and signal-dense cards (priority bars, label chip, assignee, age)
- **Keyboard-first** — `N` for a new task, `/` to search, Enter to open a focused card
- **Persistence** — board state survives reloads via a versioned localStorage schema, with seed data and one-click reset
- **Empty states** for filtered and empty columns
- **Responsive** — sidebar collapses on mobile, columns scroll with snap at small widths

## Tech stack

- React 19 + TypeScript (strict)
- Vite
- Hand-written CSS with design tokens (no UI kit) — every component and style built from scratch
- Component structure: `App` (board + state) → `TaskCard`, `TaskModal`; shared types and seed data in `src/lib`

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Deploy the `dist/` output to Vercel, Netlify or GitHub Pages.

## AI disclosure

Built with AI coding assistance (Claude) for scaffolding and review; architecture, design decisions and all shipped code reviewed and owned by the author.
