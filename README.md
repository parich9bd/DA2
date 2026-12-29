# DA2

A personal landing page for [Pari](https://github.com/parich9bd), featuring a cinematic hero that unfolds as you scroll. The page includes a personal photo, a project showcase, and links to GitHub.

## Features

- Scroll-driven animations powered by GSAP and ScrollTrigger
- Responsive layouts for desktop and mobile
- Configurable hero content, image, badges and links
- React and TypeScript with Tailwind CSS and a shadcn-compatible component structure

## Getting started

You need Node.js 20.19 or later, or 22.12 or later, and npm.

```bash
git clone https://github.com/parich9bd/DA2.git
cd DA2
npm install
npm run dev
```

Open the local URL printed in your terminal, then scroll to explore the page.

## Available commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server. |
| `npm run build` | Type-check the project and create a production build in `dist/`. |
| `npm run preview` | Preview the production build locally after running `npm run build`. |

## Customisation

Edit `src/App.tsx` to change the name, text, badges, calls to action and GitHub links. The photo is stored at `public/pari.jpg`; replace that file or update the `AVATAR` path in `src/App.tsx` to use another image.

## Project structure

```text
public/pari.jpg                       Personal photo
src/App.tsx                           Page content and hero configuration
src/components/ui/cinematic-landing-hero.tsx
                                      Reusable animated hero component
src/index.css                         Global styles and Tailwind theme
src/lib/utils.ts                      Class-name utility
```

Built with React, TypeScript, Vite, Tailwind CSS and GSAP.
