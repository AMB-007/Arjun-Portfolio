# Arjun M Babu — Data Science & Machine Learning Portfolio

**Data Science & Machine Learning | Seeking Data Analyst and Data Scientist Roles**

Personal portfolio built with **React, Vite, Tailwind CSS v4, and Three.js**, pairing editorial typography and an Ivory Stone / Midnight Slate palette with real project metrics, inline SVG data visualizations, and printable CV support.

- **Portfolio:** [https://arjun-m-babu.vercel.app](https://arjun-m-babu.vercel.app)
- **GitHub:** [https://github.com/AMB-007](https://github.com/AMB-007)
- **LinkedIn:** [https://www.linkedin.com/in/arjun-m-babu](https://www.linkedin.com/in/arjun-m-babu)
- **Email:** [arjunmbabu.ds@gmail.com](mailto:arjunmbabu.ds@gmail.com)

## Highlights

- **Palette & Contrast:** Muted Light (`#F4F1EA`) and Dark (`#0C1118`) token system in `src/config/theme.config.js` with WCAG AA compliance.
- **6 Streamlined Sections:** Hero + verified proof strip, About, Projects (3 analytical case-study cards with inline SVG SHAP/CNN/Severity visualizations + compact list), Skills, Experience timeline, and Contact.
- **Calm 3D Data Lattice:** Monochrome slate and bronze particle lattice (`HeroDataLattice.jsx`) deferred post-first-paint with automatic SVG poster fallback (`DataLatticePoster.jsx`).
- **Desktop Custom Cursor:** Smooth lerp ring + dot (`CustomCursor.jsx`) restricted cleanly to `(hover: hover) and (pointer: fine)` with interactive, project-view, press, and native text-input states.
- **Printable Resume & 404:** Both `/resume.html` (with monochrome `@media print` styling) and `/404.html` respect the theme preference.

## Local Development

```bash
npm install
npm run dev
npm run build
npm run preview
```
