# SuiteNinja

NetSuite system design blog and courses — Next.js, markdown content in `content/posts`.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Optional: copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL=http://localhost:3000`.

## Deploy on Vercel (recommended)

Code lives on GitHub; Vercel builds and hosts the site.

### 1. Push to GitHub

Repository: [github.com/krishanu009/suiteninja](https://github.com/krishanu009/suiteninja)

```bash
git push origin main
```

### 2. Import in Vercel

1. Sign in at [vercel.com](https://vercel.com) with GitHub (**krishanu009**).
2. **Add New… → Project** → import **krishanu009/suiteninja**.
3. Framework preset: **Next.js** (auto-detected).
4. Build command: `npm run build` · Output: default · Install: `npm install`.

### 3. Environment variables

In **Project → Settings → Environment Variables**, add:

| Name | Value | Environments |
|------|--------|--------------|
| `NEXT_PUBLIC_SITE_URL` | `https://<your-project>.vercel.app` (update when you add a custom domain) | Production, Preview |

Do **not** set `ADMIN_ENABLED=true` on Vercel. Publish posts by committing markdown under `content/posts`.

### 4. Deploy

Click **Deploy**. Later pushes to `main` redeploy automatically.

### 5. Custom domain (optional)

**Project → Settings → Domains** → add your domain → set DNS at your registrar as Vercel instructs → set `NEXT_PUBLIC_SITE_URL` to `https://yourdomain.com` and redeploy.

## Content

- Blog: `kind: post` in frontmatter  
- Stories: `kind: story`  
- Course lessons: `kind: course`

Site metadata and author copy: `lib/site.ts`.