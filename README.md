# Abdullah Bin Zubair Hashmi — Portfolio

Interactive 3D portfolio built with Next.js 16, React 19, Three.js, Prisma, and Tailwind CSS v4.

## Features

- 3D scroll-driven portfolio with classic 2D fallback mode
- Project case study pages with live demo and GitHub links
- Admin CMS for skills, projects, experience, certifications, and more
- SEO: metadata, JSON-LD, sitemap, robots.txt, PWA manifest

## Setup

```bash
cp .env.example .env
npm install
npm run db:push
npm run db:seed
npm run dev
```

Set `ADMIN_USERNAME`, `ADMIN_PASSWORD`, and `SESSION_SECRET` in `.env` before seeding.

## Deploy

Recommended: [Vercel](https://vercel.com) with a production database (Neon, Supabase, or Turso).

## Repository

[github.com/AbdullahHashmi663/Portfolio](https://github.com/AbdullahHashmi663/Portfolio)
