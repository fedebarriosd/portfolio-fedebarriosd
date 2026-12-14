# portfolio-fedebarriosd

Personal portfolio (static SPA). React 18 + Vite + Tailwind CSS + framer-motion + React Router. Deployed on Vercel.

```bash
npm install
npm run dev      # dev server
npm run build    # production build -> dist/
```

## Where things are

| Path | What it is |
|---|---|
| `src/main.jsx` | Entry point and **route table** (which URL shows which component) |
| `src/App.jsx` | Shared layout: navbar, footer, cursor, vim keys, page background |
| `src/components/` | One file per page (`Hero`, `About`, `CSLUA`, `Projects`, `Contact`, `Gracias`, `NotFound`) plus shared pieces (`Navbar`, `PageHeader`, `Reveal`, `ImageModal`, `Cursor`, `VimNav`, `TopProgress`) |
| `src/data/` | **Content you edit**: `projects.js` (project cards), `skills.jsx` (skill icons) |
| `src/hooks/` | Reusable logic (`useOrbitDrag`: the draggable dot around the profile photo) |
| `src/pageTheme.js` | Per-page accent color / background, and the page order used by `h`/`l` keys |
| `src/context/` | Dark mode state |
| `src/index.css` | Tailwind setup + custom classes (`btn-*`, `card-retro-*`, `texture-*`, `bg-page-*`) |
| `public/` | Static files served as-is (project screenshots, favicon) |
| `tailwind.config.js` | Brand colors (`orange`, `amber`, `navy`, `periwinkle`) and font |

## Common edits

- **Add a project**: add an entry to `src/data/projects.js`; put its image in `public/` (WebP preferred).
- **Add a skill**: add an entry to `src/data/skills.jsx`.
- **Add a page**: create the component, add a `<Route>` in `src/main.jsx`, then add it to `navItems` in `Navbar.jsx` and to `PAGE_THEME`/`PAGE_ORDER` in `pageTheme.js`.
- **Contact form**: posts to Formspree, which redirects to `/gracias`.
