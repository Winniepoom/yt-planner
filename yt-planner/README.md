# YT Planner

A minimal YouTube content planner — kanban board, drag & drop, localStorage persistence.

## Tech stack

- **React 18** + **Vite**
- **lucide-react** icons
- **localStorage** for persistence (no backend needed)
- **Vercel** for hosting

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Deploy to Vercel (3 steps)

### Option A — Vercel CLI (fastest)
```bash
npm install -g vercel
vercel
```
Follow the prompts. Done — you'll get a live URL instantly.

### Option B — GitHub + Vercel dashboard
1. Push this folder to a GitHub repo
2. Go to https://vercel.com/new
3. Import your repo — Vercel auto-detects Vite, no config needed
4. Click Deploy

## Adding a database later

When localStorage isn't enough (e.g. you want access across devices):

1. Create a free [Supabase](https://supabase.com) project
2. Add a `videos` table with columns: `id`, `title`, `stage`, `date`, `notes`, `category`, `created_at`
3. Replace the `useVideos` hook with Supabase queries using `@supabase/supabase-js`

## MVP features

- 5-stage kanban board (Idea → Scripting → Filming → Editing → Scheduled)
- Drag & drop between columns
- Add / edit / delete videos
- Publish date + category tags
- Upcoming schedule in sidebar
- Stats overview
- Dark theme
- Persistent via localStorage

## Roadmap ideas

- [ ] Calendar view
- [ ] Recurring video series
- [ ] YouTube API integration (auto-populate video stats)
- [ ] Supabase sync for multi-device
- [ ] Export to CSV
