# PuffPal 🐾

**Your tiny companion for gentle progress.**

---

## Overview

PuffPal is a productivity companion platform built around a simple idea: progress should feel warm, not stressful. Instead of cold, metrics-driven to-do apps, PuffPal pairs your daily task list with a hand-crafted, fully customizable animal companion that lives alongside you — celebrating your wins, cheering you on, and reminding you that showing up matters more than doing everything.

You pick your companion: a cat, dog, rabbit, giraffe, or capybara. You name them, choose their colors and accessories, set their mood. Then every time you check off a task, they respond with a gentle encouragement message. Your journey gets logged in a visual journal so you can look back and see how far you've come — one small task at a time.

PuffPal also includes a gentle social layer: add friends, see their daily activity, and send little emoji encouragements to cheer each other on. Accountability without pressure. Warmth without noise.

---

## Screenshots

> Screenshots coming soon — run the app locally with the setup steps below!

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Database | PostgreSQL + Prisma ORM |
| Auth | NextAuth.js (Credentials) |
| Animations | Framer Motion |
| Data Fetching | TanStack React Query |
| Avatars | Custom SVG components |
| Dates | date-fns |
| Desktop App | Electron (frameless floating window) |

---

## Features

- **Custom Companions** — 5 animal types (cat, dog, rabbit, giraffe, capybara), 10 body colors, 3 ear styles, 5 expressions, 5 accessories. All rendered as crisp, handcrafted SVGs.
- **Daily Task Tracker** — Add, complete, edit, and delete tasks. Inline editing. Gentle completion animations.
- **Encouragement Engine** — Your companion delivers warm, rotating messages every time you complete a task.
- **Journal of Wins** — Scrollable history of your past days, with per-day progress bars and expandable task lists.
- **Social Circle** — Add friends by email, accept/decline requests, see their activity feed, send emoji encouragements.
- **Floating Companion Widget** — A draggable companion widget (in-browser preview of the desktop experience) that shows your tasks in a mini panel on click.
- **Desktop App (Electron)** — A real always-on-top floating companion window that lives on your actual desktop. Frameless, draggable, system-tray aware. Built with Electron + the same Next.js frontend.

---

## Architecture Overview

### App Router Structure

```
src/app/
  (auth)/          # Login + Signup pages (no sidebar layout)
  (main)/          # Authenticated app (sidebar + header layout)
    dashboard/     # Task management + companion display
    journal/       # Historical task view
    social/        # Friends + activity feed
    companion/     # Desktop companion preview
    create-companion/ # Avatar creation/editing
  api/             # Route handlers
    auth/          # NextAuth + registration
    tasks/         # CRUD for tasks
    avatar/        # GET/POST avatar
    journal/       # Grouped task history
    social/        # Friends, activity, encouragements
    user/          # User search
```

### Auth Flow

NextAuth.js is configured with a CredentialsProvider. On login, credentials are validated against bcrypt-hashed passwords in PostgreSQL. A JWT is issued containing the user ID, which is accessible in server components via `getServerSession(authOptions)` and in client components via `useSession()`.

### Avatar System

All avatars are pure SVG React components. Each animal (CatAvatar, DogAvatar, etc.) accepts `bodyColor`, `expression`, `earVariant`, `accessory`, and `size` props and renders differently based on each. The `AvatarDisplay` component routes to the correct animal based on `animalType`. This means zero image dependencies and infinite customization.

### Social Graph

Friendships are stored as directed edges with a `status` field (`pending` → `accepted`). The sender can cancel pending requests; the receiver can accept or decline. The activity feed queries `SocialActivity` records from all accepted friends. Encouragements are stored as a separate `Encouragement` table for future notification features.

---

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL (local or cloud — [Neon](https://neon.tech) works great)
- npm or yarn

### Installation

1. **Clone the repo**
   ```bash
   git clone https://github.com/yourusername/puffpal.git
   cd puffpal
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and fill in:
   - `DATABASE_URL` — your PostgreSQL connection string
   - `NEXTAUTH_SECRET` — generate with `openssl rand -base64 32`
   - `NEXTAUTH_URL` — `http://localhost:3000` for local dev

4. **Set up the database**
   ```bash
   npx prisma migrate dev --name init
   ```

5. **Seed demo data**
   ```bash
   npx prisma db seed
   ```
   This creates three demo accounts:
   - `demo@puffpal.app` / `password123`
   - `luna@puffpal.app` / `password123`
   - `mochi@puffpal.app` / `password123`

6. **Start the dev server**
   ```bash
   npm run dev
   ```
   Visit [http://localhost:3000](http://localhost:3000)

---

## Project Structure

```
puffpal/
├── prisma/
│   ├── schema.prisma         # Database schema
│   └── seed.ts               # Demo data seeding
├── src/
│   ├── app/
│   │   ├── (auth)/           # Login + Signup pages
│   │   ├── (main)/           # Authenticated app layout + pages
│   │   ├── api/              # Next.js API routes
│   │   ├── globals.css       # Global styles + animations
│   │   ├── layout.tsx        # Root layout with providers
│   │   └── page.tsx          # Landing page
│   ├── components/
│   │   ├── avatar/           # Avatar creation system + SVG animals
│   │   ├── companion/        # Floating companion + speech bubble
│   │   ├── journal/          # Day entry cards
│   │   ├── layout/           # Sidebar + mobile header
│   │   ├── social/           # Friends list, activity feed, encouragements
│   │   ├── tasks/            # Task input, item, list
│   │   └── ui/               # Button, Card, Input, Badge, Modal
│   ├── hooks/                # React Query data hooks
│   ├── lib/
│   │   ├── auth.ts           # NextAuth configuration
│   │   ├── prisma.ts         # Prisma singleton
│   │   └── utils.ts          # Utility functions
│   └── types/                # TypeScript types
├── .env.example
├── next.config.js
├── tailwind.config.ts
└── package.json
```

---

## Database Schema

**User** — id, email, name, password (hashed), timestamps
**Avatar** — linked 1:1 to User, stores all customization options
**Task** — linked to User, has title, completed flag, date (which day it belongs to)
**Friendship** — directed edge between two users, status: pending/accepted/rejected
**SocialActivity** — public activity records (task_completed, tasks_summary)
**Encouragement** — emoji reactions sent between friends

---

## Key Design Decisions

**Why Next.js App Router?**
Server Components let us do auth checks and database queries at the layout level without client-side waterfalls. The `(main)/layout.tsx` redirects unauthenticated users at render time.

**Why SVG avatars instead of images?**
Full programmatic control. Each animal responds to `bodyColor`, `expression`, `earVariant`, and `accessory` props in real-time. No image uploads, no CDN, no format headaches. The avatars look the same at any size.

**Why React Query?**
Clean separation between server state and UI state. Mutations automatically invalidate related queries. The `useTasks` hook keeps the dashboard, companion widget, and journal all in sync without prop drilling.

**Why soft pastels?**
The entire design philosophy is "gentle progress." Harsh colors would undermine that message. The puff-lavender, puff-cream, and puff-blush palette creates a calm, warm atmosphere that reduces anxiety around productivity.

---

## Contributing

1. Fork the repo
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Make your changes and write a clear commit message
4. Open a pull request describing what you changed and why

All contributions welcome — especially new animal types, accessories, and encouragement messages!

---

## Future Roadmap

- **Desktop App via Electron/Tauri** — A real system-tray companion that floats on your desktop, reminding you of tasks and celebrating completions in real time.
- **Companion Evolution & Growth System** — Your companion levels up as you complete more tasks. New accessories and expressions unlock over time.
- **Mood Tracking & Emotional Check-ins** — A gentle daily check-in that adapts your companion's behavior and messages to your current emotional state.
- **Calendar Integration** — Connect Google Calendar or iCal to automatically populate tasks from your schedule.
- **Companion Visits Between Friends** — Send your companion to "visit" a friend's app to deliver an encouragement.
- **Accessories Unlock & Reward System** — Earn new accessories by completing milestones (7-day streak, 50 tasks, etc.).
- **Mobile App (React Native)** — Take your companion everywhere with a native iOS and Android app.
- **AI-Powered Companion Responses** — Train a small model on the companion's personality to generate uniquely warm, context-aware responses.

---

## License

MIT — free to use, modify, and distribute.

---

*Made with 🌸 and a lot of warmth.*
