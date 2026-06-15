# Deployment Guide — ArtificAI

## Deploy to Vercel (Recommended)

### Prerequisites
- GitHub/GitLab account
- [Vercel account](https://vercel.com) (free)
- [Neon](https://neon.tech) or [Supabase](https://supabase.com) PostgreSQL database (free tier)
- [Clerk](https://clerk.com) account (free tier)

---

## Step 1: Database Setup (Neon.tech)

1. Go to [neon.tech](https://neon.tech) and create a free account
2. Create a new project → choose a region close to your users
3. Copy the **Connection String** (it looks like `postgresql://user:pass@host/dbname?sslmode=require`)
4. Save this as your `DATABASE_URL`

---

## Step 2: Clerk Authentication Setup

1. Go to [clerk.com](https://clerk.com) and create a free account
2. Create a new **Application**
3. Choose sign-in methods (Email, Google, GitHub recommended)
4. Go to **API Keys** and copy:
   - `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
   - `CLERK_SECRET_KEY`

### Configure Webhooks
1. In Clerk dashboard → **Webhooks** → **Add Endpoint**
2. Endpoint URL: `https://YOUR_VERCEL_URL.vercel.app/api/webhooks/clerk`
3. Subscribe to events:
   - ✅ `user.created`
   - ✅ `user.updated`
   - ✅ `user.deleted`
4. Click **Create** and copy the **Signing Secret** → save as `CLERK_WEBHOOK_SECRET`

---

## Step 3: Push Code to GitHub

```bash
git init
git add .
git commit -m "feat: initial ArtificAI release"
git remote add origin https://github.com/yourusername/artificai.git
git push -u origin main
```

---

## Step 4: Deploy on Vercel

1. Go to [vercel.com/new](https://vercel.com/new)
2. Import your GitHub repository
3. Framework: **Next.js** (auto-detected)
4. Add **Environment Variables**:

| Variable | Value |
|----------|-------|
| `DATABASE_URL` | Your Neon connection string |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | From Clerk dashboard |
| `CLERK_SECRET_KEY` | From Clerk dashboard |
| `CLERK_WEBHOOK_SECRET` | From Clerk webhooks |
| `NEXT_PUBLIC_CLERK_SIGN_IN_URL` | `/sign-in` |
| `NEXT_PUBLIC_CLERK_SIGN_UP_URL` | `/sign-up` |
| `NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL` | `/dashboard` |
| `NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL` | `/dashboard` |
| `NEXT_PUBLIC_APP_URL` | `https://YOUR_DOMAIN.vercel.app` |

5. Click **Deploy**

---

## Step 5: Run Database Migrations

After first deployment, run locally (pointing to production DB):

```bash
# Update DATABASE_URL in .env.local to production DB
npm run db:push
```

Or use Vercel's **Run Command** feature to run `prisma db push` as a build command.

---

## Step 6: Update Clerk Webhook URL

1. Copy your Vercel deployment URL (e.g., `https://artificai.vercel.app`)
2. Go back to Clerk → Webhooks
3. Update the endpoint URL to your real Vercel URL

---

## Step 7: Verify Deployment

- ✅ Landing page loads at `https://your-app.vercel.app`
- ✅ Sign up creates a user in your DB
- ✅ Dashboard generates images via Pollinations
- ✅ History persists across sessions
- ✅ Favorites toggle works

---

## Custom Domain (Optional)

1. In Vercel → your project → **Settings** → **Domains**
2. Add your custom domain
3. Update DNS records as instructed
4. Update `NEXT_PUBLIC_APP_URL` to your custom domain
5. Update Clerk webhook URL to your custom domain

---

## Scaling Considerations

| Concern | Solution |
|---------|----------|
| DB connections | Use Neon's connection pooling |
| Image storage | Store URLs only (Pollinations CDN handles delivery) |
| Rate limiting | Add `@upstash/ratelimit` middleware |
| Caching | Add Redis cache for history queries |
| CDN | Vercel Edge Network handles static assets automatically |

---

## Environment Variables Checklist

- [ ] `DATABASE_URL` — PostgreSQL connection string
- [ ] `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` — Clerk public key
- [ ] `CLERK_SECRET_KEY` — Clerk secret key
- [ ] `CLERK_WEBHOOK_SECRET` — Clerk webhook signing secret
- [ ] `NEXT_PUBLIC_CLERK_SIGN_IN_URL` = `/sign-in`
- [ ] `NEXT_PUBLIC_CLERK_SIGN_UP_URL` = `/sign-up`
- [ ] `NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL` = `/dashboard`
- [ ] `NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL` = `/dashboard`
- [ ] `NEXT_PUBLIC_APP_URL` — Your production URL
