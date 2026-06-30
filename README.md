# Abdullah Bin Zubair Hashmi — Portfolio

Interactive 3D portfolio built with Next.js 16, React 19, Three.js, Prisma, and Tailwind CSS v4.

## Features

- 3D scroll-driven portfolio with classic 2D fallback mode
- Project case study pages with live demo and GitHub links
- Admin CMS for skills, projects, experience, certifications, and more
- SEO: metadata, JSON-LD, sitemap, robots.txt, PWA manifest
- **PostgreSQL on Supabase** for production

## Setup (local)

```bash
cp .env.example .env
npm install
npm run db:push
npm run db:seed
npm run dev
```

## Supabase database setup

1. Create a project at [supabase.com](https://supabase.com)
2. Copy **Reference ID** from **Settings → General**
3. Generate connection strings:

```bash
node scripts/setup-supabase-env.mjs YOUR_PROJECT_REF ap-southeast-1
```

4. Add your Supabase API keys to `.env`:

```env
NEXT_PUBLIC_SUPABASE_ANON_KEY="sb_publishable_..."
SUPABASE_SERVICE_ROLE_KEY="sb_secret_..."
```

5. Push schema and seed:

```bash
npm run db:push
npm run db:seed
```

Use the **Asia-Pacific** pooler region shown in **Connect → ORM → Prisma** (e.g. `ap-southeast-1`, `ap-south-1`).

## Deploy (Vercel)

Set these environment variables:

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | Pooled URL (port **6543**, `?pgbouncer=true`) |
| `DIRECT_URL` | Direct URL (port **5432**) for migrations |
| `SESSION_SECRET` | Random secret for admin sessions |
| `ADMIN_USERNAME` | Admin login username |
| `ADMIN_PASSWORD` | Admin login password |
| `NEXT_PUBLIC_SUPABASE_URL` | `https://[ref].supabase.co` |

## Repository

[github.com/AbdullahHashmi663/Portfolio](https://github.com/AbdullahHashmi663/Portfolio)
