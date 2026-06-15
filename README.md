# ArtificAI — Multimodal AI Image Generation Studio

> A production-ready AI Image Generation SaaS built with Next.js 15, Clerk Auth, PostgreSQL/Prisma, and Pollinations AI.

![ArtificAI Banner](https://image.pollinations.ai/prompt/A%20futuristic%20AI%20art%20studio%20interface%2C%20dark%20theme%2C%20neon%20violet%20and%20cyan%20colors%2C%20glassmorphism%2C%20ultra%20detailed?width=1200&height=400&model=flux&nologo=true&seed=99999)

---

## ✨ Features

- 🎨 **AI Image Generation** — Free, powered by Pollinations AI (Flux model)
- 🪄 **AI Prompt Enhancer** — Transforms simple prompts into cinematic, detailed descriptions
- 📐 **Multi-Resolution Support** — 512×512 to 1536×1024, 5 aspect ratios
- 🖼️ **Batch Generation** — Generate 1, 2, or 4 images per prompt
- 📚 **Generation History** — Full history with search, date filtering, and sorting
- ❤️ **Favorites System** — Save and organize your best creations
- ⬇️ **Instant Downloads** — Full-resolution PNG downloads
- 🌙 **Dark / Light Mode** — Full theme support
- 🔒 **Auth with Clerk** — Sign up, sign in, protected routes
- 📱 **Fully Responsive** — Mobile, tablet, and desktop

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS + Framer Motion |
| Auth | Clerk |
| Database | PostgreSQL |
| ORM | Prisma |
| AI Provider | Pollinations AI (Flux + Mistral) |
| Deployment | Vercel |

---

## 🚀 Quick Start

### 1. Clone & Install

```bash
git clone <your-repo>
cd ai-image-studio
npm install
```

### 2. Set Up Environment Variables

```bash
cp .env.example .env.local
```

Fill in the values in `.env.local`:

| Variable | Where to Get |
|----------|-------------|
| `DATABASE_URL` | [neon.tech](https://neon.tech) (free PostgreSQL) |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | [clerk.com](https://clerk.com) dashboard |
| `CLERK_SECRET_KEY` | Clerk dashboard → API Keys |
| `CLERK_WEBHOOK_SECRET` | Clerk dashboard → Webhooks |

### 3. Set Up the Database

```bash
npm run db:generate   # Generate Prisma client
npm run db:push       # Push schema to database
```

### 4. Configure Clerk Webhooks

In your Clerk dashboard:
1. Go to **Webhooks** → **Add Endpoint**
2. URL: `https://yourdomain.com/api/webhooks/clerk`
3. Subscribe to: `user.created`, `user.updated`, `user.deleted`
4. Copy the signing secret → set as `CLERK_WEBHOOK_SECRET`

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 📁 Project Structure

```
├── app/
│   ├── (dashboard)/          # Protected dashboard routes
│   │   ├── dashboard/        # Main generation page
│   │   ├── history/          # Generation history
│   │   ├── favorites/        # Saved favorites
│   │   └── settings/         # User settings
│   ├── api/
│   │   ├── generate-image/   # POST — Generate images
│   │   ├── enhance-prompt/   # POST — Enhance prompt with AI
│   │   ├── history/          # GET — Fetch history
│   │   ├── favorite/         # POST — Toggle favorite
│   │   ├── image/            # DELETE — Delete generation
│   │   └── webhooks/clerk/   # Clerk user sync
│   ├── sign-in/              # Auth pages
│   ├── sign-up/
│   └── page.tsx              # Landing page
├── components/
│   ├── landing/              # Landing page components
│   ├── dashboard/            # Sidebar, Topbar
│   ├── generate/             # Generation UI components
│   └── shared/               # Reusable utilities
├── lib/
│   ├── db.ts                 # Prisma singleton
│   ├── pollinations.ts       # AI provider
│   └── utils.ts              # Utility functions
├── prisma/
│   └── schema.prisma         # Database schema
└── types/
    └── index.ts              # TypeScript types
```

---

## 🔌 API Reference

### `POST /api/generate-image`
```json
{
  "prompt": "string",
  "enhancedPrompt": "string (optional)",
  "resolution": "1024x1024",
  "aspectRatio": "1:1",
  "count": 1
}
```

### `POST /api/enhance-prompt`
```json
{ "prompt": "A dragon" }
```

### `GET /api/history`
Query params: `page`, `pageSize`, `search`, `dateFrom`, `dateTo`, `favoritesOnly`, `sortOrder`

### `POST /api/favorite`
```json
{ "id": "generation-id", "favorite": true }
```

### `DELETE /api/image?id=generation-id`

---

## 🎨 Design System

- **Primary**: Electric Violet `hsl(270, 80%, 60%)`
- **Accent**: Neon Cyan `hsl(188, 86%, 45%)`
- **Background**: Deep Slate `hsl(240, 10%, 3.9%)`
- **Glassmorphism**: `backdrop-blur-xl` + `bg-white/5` + `border-white/10`

---

## 📄 License

MIT © 2025 ArtificAI
