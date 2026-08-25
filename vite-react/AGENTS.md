# Agent Instructions

## Project

- This is a small Vite + React 19 application using ES modules.
- The browser entry point is `src/main.jsx`; it mounts `App` into `#root` and imports global styles from `src/index.css`.
- There is no established component, routing, state-management, or service-layer structure yet. Keep changes local and avoid introducing abstractions until the UI needs them.
- Use `src/assets/` for source-controlled imported assets. Files in `public/` are served from the site root; `public/icons.svg` is an SVG symbol sprite.
- Update the template metadata in `index.html` when changing the resume's title or branding.

## Commands

- Install dependencies with `npm install`.
- Start development with `npm run dev`.
- Run the production build with `npm run build`.
- Run lint with `npm run lint`.
- Preview a production build with `npm run preview`.

After source changes, run `npm run lint` and `npm run build`. Treat the build as the authoritative check because `src/main.jsx` currently references `src/App.jsx` and `src/index.css`, which must exist for the app to run.

## Conventions

- Preserve the existing JavaScript/JSX style and Vite configuration unless the task requires a change.
- React Compiler is not enabled; do not rely on compiler-specific behavior.
- Keep the single-entry structure while the project remains small. Extract components only when that improves a concrete UI boundary or reuse.
- Remove template assets only after confirming they are not used.

## Documentation

- See [README.md](README.md) for the baseline Vite and Oxlint setup.
