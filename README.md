# DA2

A personal landing page for Pari, with a cinematic, scroll-driven hero and a link to [GitHub](https://github.com/parich9bd).

## Run locally

Requires Node.js 20.19+ or 22.12+ and npm.

```bash
npm install
npm run dev
```

Open the local address printed in the terminal. Scroll to explore the animation.

## Commands

- `npm run dev` — start the development server.
- `npm run build` — type-check and create a production build in `dist/`.
- `npm run preview` — preview the production build locally.

## Project structure

- `src/App.tsx` — personal content, links and hero configuration.
- `src/components/ui/cinematic-landing-hero.tsx` — reusable animated hero.
- `src/index.css` — global styles and Tailwind theme.
- `src/lib/utils.ts` — class-name utility for shadcn-compatible components.

Built with React, TypeScript, Vite, Tailwind CSS and GSAP. The profile image is stored at `public/pari.jpg`; replace it to use another image.
# DA2
