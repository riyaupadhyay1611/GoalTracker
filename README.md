# Pixel Pact

A pixel-art couples productivity & connection app — shared daily goals, journaling, a Pomodoro
"focus battle" arena, a love letter mailbox, memory timeline, virtual pets, and analytics.

## Tech Stack

- **Frontend:** Vite + React + TypeScript + Tailwind CSS + Framer Motion + React Router +
  TanStack Query + Recharts + Fabric.js + Zustand + Axios + Socket.IO client
- **Backend:** Express + TypeScript + Mongoose + JWT auth + bcrypt + Socket.IO
- **Database:** MongoDB (`pixel-pact`)

## Folder Structure

```
CutuApp/
├── server/                  # Express + TypeScript API
│   ├── src/
│   │   ├── config/          # db.ts (Mongo connection)
│   │   ├── controllers/      # route handler logic
│   │   ├── middleware/        # auth (JWT), error handler
│   │   ├── models/            # Mongoose schemas
│   │   ├── routes/            # Express routers
│   │   ├── services/          # xpService (XP/leveling)
│   │   ├── sockets/            # Socket.IO server + emit helpers
│   │   ├── types/express/      # req.user type augmentation
│   │   ├── utils/               # ApiError, asyncHandler, generateToken
│   │   ├── app.ts                # Express app (middleware + routes)
│   │   └── index.ts              # entrypoint (connects DB, starts http+socket server)
│   ├── .env.example
│   └── package.json
│
└── client/                  # Vite + React + TS frontend
    └── src/
        ├── pages/             # DailyGoals, Analytics, Pomodoro, Mailbox, Quests, Shop, Login, Register
        ├── components/        # GoalPanel, JournalPanel, DrawingCanvas, NavBar, MailboxDrawer, etc.
        ├── layouts/            # MainLayout (nav + outlet)
        ├── hooks/              # useAuth, useSocket
        ├── services/           # axios API clients per resource
        ├── context/            # AuthContext, SocketContext
        ├── store/              # Zustand UI store (tabs, drawer state)
        ├── types/              # shared TS types mirroring backend models
        └── utils/              # xp/level helpers
```

## MongoDB Schema Overview

| Collection         | Key fields |
|---------------------|------------|
| `users`             | username, email, password (hashed), avatar, xp, coins, petId, partnerId, streak |
| `goals`             | userId, title, completed, tallyCount, createdAt |
| `journalentries`    | userId, content, mood, isShared, createdAt |
| `drawings`          | userId, canvasData (PNG data URL), createdAt |
| `pets`              | userId, petType, petName, level, xp, accessories[] |
| `pomodorosessions`  | userId, duration, completed, xpEarned, createdAt |
| `memorycards`       | date, userAData, userBData, winner, createdAt |
| `loveletters`       | senderId, receiverId, message, stickers[], drawingAttachment, isRead |
| `achievements`      | userId, achievementType, unlockedAt |

## API Endpoints

All routes (except `/api/auth/register`, `/api/auth/login`, `/api/auth/logout`, `/api/health`)
require `Authorization: Bearer <token>`.

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST   | `/api/auth/register` | Create account (also creates a Pet) |
| POST   | `/api/auth/login` | Log in, returns JWT |
| POST   | `/api/auth/logout` | Stateless logout |
| GET    | `/api/auth/me` | Current user profile |
| GET    | `/api/goals` | My goals |
| GET    | `/api/goals/partner` | Partner's goals (read-only) |
| POST   | `/api/goals` | Create goal |
| PUT    | `/api/goals/:id` | Update goal (completion awards XP) |
| DELETE | `/api/goals/:id` | Delete goal |
| GET    | `/api/journal` | My journal entries (`?shared=true` includes partner's shared entries) |
| POST   | `/api/journal` | Create entry |
| PUT    | `/api/journal/:id` | Update entry |
| DELETE | `/api/journal/:id` | Delete entry |
| GET    | `/api/drawings` | My saved doodles |
| POST   | `/api/drawings` | Save a doodle (canvas data URL) |
| DELETE | `/api/drawings/:id` | Delete a doodle |
| GET    | `/api/pets/me` | My pet |
| GET    | `/api/pets/couple` | Both partners' pets |
| PUT    | `/api/pets/me` | Rename pet / update accessories |
| GET    | `/api/pomodoro` | My pomodoro sessions |
| POST   | `/api/pomodoro` | Log a session (completed sessions award XP) |
| GET    | `/api/mailbox` | My inbox (love letters received) |
| GET    | `/api/mailbox/sent` | Letters I've sent |
| POST   | `/api/mailbox` | Send a letter to my partner |
| PUT    | `/api/mailbox/:id/read` | Mark a letter as read |
| GET    | `/api/memory-cards` | Recent memory cards (`?limit=`) |
| GET    | `/api/memory-cards/:date` | Memory card for a specific date |
| GET    | `/api/achievements` | My unlocked achievements |
| POST   | `/api/achievements` | Unlock an achievement |
| GET    | `/api/analytics/overview` | Me vs. partner stats (last 7 days) |
| GET    | `/api/analytics/weekly-progress` | Daily completed-goal counts for the last 7 days |
| GET    | `/api/analytics/trends` | Daily XP/session totals (`?days=30`) |
| GET    | `/api/analytics/leaderboard` | Me + partner ranked by XP |

## Real-Time Events (Socket.IO)

Clients connect with `auth: { token: <JWT> }`. Events are broadcast globally (couple-wide) or to
a specific user's room (`user:<id>`):

- `goal:created`, `goal:updated`, `goal:deleted`
- `journal:created`, `journal:updated` (shared entries only)
- `drawing:created`
- `pet:updated`
- `pomodoro:created`
- `xp:updated`
- `achievement:unlocked`
- `mailbox:newLetter` (sent to the receiving partner's room)

## State Management Strategy

- **Server state** (goals, journal, pomodoro, analytics, mailbox, pets, memory cards) is managed
  with **TanStack Query** — cached, refetched on socket events via `queryClient.invalidateQueries`.
- **Auth state** (current user, JWT) lives in `AuthContext`, persisted to `localStorage`.
- **Socket connection** is provided via `SocketContext`, re-created whenever the JWT changes.
- **Local UI state** (active analytics/mailbox tab, drawer open/closed) lives in a small
  **Zustand** store (`uiStore`).

## Local Development Setup

### Prerequisites
- Node.js 18+
- MongoDB running locally (`mongodb://localhost:27017`)

### 1. Backend

```bash
cd server
cp .env.example .env   # set JWT_SECRET to a real secret
npm install
npm run dev             # http://localhost:5001
```

> Note: port `5001` is used instead of `5000` because macOS's AirPlay Receiver
> commonly occupies port 5000.

### 2. Frontend

```bash
cd client
npm install
npm run dev             # http://localhost:5173
```

The Vite dev server proxies `/api` and `/socket.io` to `http://localhost:5001`.

### 3. Create a couple

Register two accounts. To link them as partners, set each user's `partnerId` to the other's
`_id` directly in MongoDB (a "link partner" UI/endpoint can be added as a follow-up):

```js
// in mongosh, against the pixel-pact database
db.users.updateOne({ email: "a@example.com" }, { $set: { partnerId: ObjectId("<b-id>") } })
db.users.updateOne({ email: "b@example.com" }, { $set: { partnerId: ObjectId("<a-id>") } })
```

## Production Build

```bash
# backend
cd server && npm run build && npm start

# frontend
cd client && npm run build   # outputs to client/dist, serve with any static host
```

## Deployment Notes

- Set `MONGO_URI` to a managed MongoDB (e.g. Atlas) connection string.
- Set `JWT_SECRET` to a strong random value and `JWT_EXPIRES_IN` as desired.
- Set `CLIENT_URL` to the deployed frontend origin (used for CORS and Socket.IO).
- Build the frontend (`npm run build` in `client/`) and serve `client/dist` via a static host
  or CDN, with the API reachable at `/api` and `/socket.io` (reverse-proxy to the Express server).
