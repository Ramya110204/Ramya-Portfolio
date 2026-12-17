# Ramya Arjunan | Developer Portfolio

A responsive personal portfolio built with Next.js App Router, TypeScript, Tailwind CSS v4, Framer Motion, Lucide icons, and next-themes. It includes a light/dark theme switcher and resume download link.

## Requirements
- Node.js 20.9+ (Node 24 is fine)
- npm

## Setup
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Add your profile photo and resume
1. Copy a clear portrait photo into `public/` and name it `profile.jpg` (square or portrait crop works best).
2. Copy your latest resume PDF into `public/` and name it `Ramya-Arjunan-Resume.pdf`.
3. The photo area shows an initials fallback until `profile.jpg` is added. The resume button downloads the PDF once it is present.

## Personalize links
Edit `lib/data.ts` and replace the LinkedIn and GitHub placeholder URLs with your actual profile URLs. Review the education dates and percentage values before publishing.

## Production
```bash
npm run build
npm run start
```

## Deploy
Push the project to GitHub and import the repository into Vercel. No environment variables are required for this static portfolio.
