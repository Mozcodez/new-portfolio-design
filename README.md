# Portfolio — React + Vite

A light-mode personal portfolio, built with React and Vite.
Coral/rose accent palette · Cormorant Garamond + DM Sans typography.

## Getting started

```bash
npm install
npm run dev
```

## Project structure

```
src/
├── App.jsx               # Root component — assembles all sections
├── App.css               # Global CSS variables, resets, shared utilities
├── main.jsx              # React entry point
└── components/
    ├── Navbar.jsx / .css
    ├── Hero.jsx   / .css
    ├── Services.jsx / .css
    ├── About.jsx  / .css      ← includes tabbed resume
    ├── Testimonials.jsx / .css
    ├── Brands.jsx / .css
    └── FooterCTA.jsx / .css
```

## Palette (CSS variables in App.css)

| Variable        | Value     | Usage                     |
| --------------- | --------- | ------------------------- |
| `--coral`       | `#E8614A` | Primary accent            |
| `--coral-light` | `#FBF0ED` | Placeholder backgrounds   |
| `--coral-mid`   | `#F5C4B0` | Borders on coral elements |
| `--coral-dark`  | `#B84530` | Hover states              |
| `--cream`       | `#FDFAF8` | Page background           |
| `--ink`         | `#1A1410` | Primary text              |
| `--ink2`        | `#4A3F38` | Secondary text            |
| `--ink3`        | `#8A7A72` | Muted / label text        |
| `--border`      | `#EDE8E4` | Borders and dividers      |
