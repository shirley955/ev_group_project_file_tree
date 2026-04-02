# EV Group Project

A full React + Vite scaffold for a 3-part urban data visualisation group project.

## Structure
- `src/pages/` page-level routes
- `src/components/common/` shared UI
- `src/components/part1/` growth analysis
- `src/components/part2/` adequacy / spatial match analysis
- `src/components/part3/` neighbourhood tool
- `src/data/raw/` original source files
- `src/data/processed/` cleaned files for the app
- `src/styles/` split CSS files
- `src/utils/` shared helpers

## Run locally
```bash
npm install
npm run dev
```

## Team workflow
Each teammate should mainly edit their own `pages/PartX.jsx`, `components/partX/`, `data/processed/partX/`, and `styles/partX.css`.
