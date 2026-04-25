# GameVault — Project 01

A responsive React SPA displaying and filtering a curated list of video games.

## Features
- Search by title or developer (live filtering)
- Sort by rating, year, price, or title
- Filter by genre
- Responsive grid layout (mobile + desktop)
- Client-side routing: Games, Login, Register, About

## Tech Stack
- React 18 (functional components + hooks)
- React Router v6
- CSS Modules

## Run locally
```bash
npm install
npm start
```

## Build & Deploy (Render.com)
1. Push this repo to GitHub
2. On Render → New → Static Site
3. Connect repo, set:
   - Build command: `npm install && npm run build`
   - Publish directory: `build`
4. Add rewrite rule: `/* → /index.html` (status 200) for SPA routing
5. Deploy!

## Submission
- GitHub: [your-repo-url]
- Live URL: [your-render-url]
