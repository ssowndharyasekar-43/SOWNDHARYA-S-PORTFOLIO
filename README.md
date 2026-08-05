# S. Sowndharya Portfolio

A premium personal portfolio website built with React, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- Elegant dark theme with purple, blue, and cyan gradient accents
- Glassmorphism UI design
- Animated hero section and page transitions
- Responsive mobile-first layout
- Scroll progress indicator
- Custom cursor glow effect
- Particle background animation
- Animated skill cards and project showcases
- Contact form layout and social links
- Dark/light mode toggle
- Production-ready Vite build

## Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- GSAP
- AOS
- React Icons

## Project Structure

- `src/App.tsx` - Main app shell and page layout
- `src/index.css` - Tailwind and global styling
- `src/data.ts` - Site data for skills, services, projects, and social links
- `src/components/` - Reusable portfolio sections and UI components

## Setup

1. Install dependencies

```bash
npm install
```

2. Run the development server

```bash
npm run dev
```

3. Build for production

```bash
npm run build
```

## Deployment

This repository includes a Vercel configuration file for static deployment.

### Vercel settings

- Framework Preset: `Vite`
- Build Command: `npm run build`
- Output Directory: `dist`
- Install Command: `npm install`

### Or deploy using the Vercel CLI

```bash
npx vercel --prod
```

## Notes

- Update the placeholder links and contact email in `src/data.ts` and `src/components/ContactSection.tsx`.
- Replace the profile image placeholder in `src/components/HeroSection.tsx` when ready.
