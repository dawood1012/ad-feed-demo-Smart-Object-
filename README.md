# AdFeed Demo Platform

AI-assisted advertisement builder showcasing full-stack engineering across authentication, media storage, generative AI enrichment, and simulated social distribution.

## Features

- **Ad feed & creator** – Upload images/videos, set pricing, and publish ads sorted by newest first.
- **Generative enhancements** – Uses OpenAI (when configured) to craft persuasive copy, hashtags, and a promotional banner.
- **Social handoff** – Sends ads to WhatsApp and Meta webhooks (configurable mock endpoints).
- **Authentication** – Email/password with verification flow, plus Google sign-in.
- **Storage & database** – MongoDB for structured data with local disk uploads (S3 ready hook).
- **Responsive UI** – Next.js + Tailwind app with live feed refresh, loading states, and Google OAuth.

## Tech Stack

| Layer     | Technology |
|-----------|------------|
| Frontend  | Next.js (App Router), TypeScript, Tailwind CSS v4 |
| Backend   | Express 5, MongoDB/Mongoose, Multer, Nodemailer, OpenAI SDK |
| Auth      | JWT, Google Identity, Email verification |
| Social    | Axios webhooks to WhatsApp + Meta |

## Getting Started

### Prerequisites

- Node.js 18+
- npm 10+
- MongoDB instance (local or Atlas)
- Optional: OpenAI API key, SMTP credentials, Google OAuth client ID

### 1. Backend setup

```bash
cd backend
cp env.example .env   # edit values
npm install
npm run dev
```

Key environment variables (see `backend/env.example`):

- `MONGODB_URI`
- `JWT_SECRET`
- `OPENAI_API_KEY` *(optional – falls back to mock copy/image)*
- `WHATSAPP_WEBHOOK_URL`, `META_GRAPH_WEBHOOK_URL`
- `SMTP_*` for email verification (defaults to JSON transport if omitted)
- `CLIENT_URLS` – comma-separated origins (e.g. `http://localhost:3000`)

### 2. Frontend setup

```bash
cd frontend
cp env.example .env.local   # set API base + Google client id
npm install
npm run dev
```

Environment:

- `NEXT_PUBLIC_API_BASE_URL` – usually `http://localhost:4000`
- `NEXT_PUBLIC_GOOGLE_CLIENT_ID` – optional, required for Google sign-in

### 3. Default URLs

- Backend API: `http://localhost:4000`
- Frontend app: `http://localhost:3000`
- Email verification callback: `http://localhost:4000/auth/verify-email?token=...`

## Development Notes

- Local uploads persist under `backend/uploads` (served via `/uploads/*`).
- When OpenAI API key is absent, mock content is generated to keep the flow demo-able.
- Webhook integrations log warnings when URLs are not configured.
- Linting: `npm run lint` (frontend) – backend uses standard formatting but no linter configured.

## Testing & Verification

- Manual happy path:
  1. Register with email/password and verify via link logged/emailed.
  2. Log in, create an ad with media upload.
  3. Confirm AI fields appear and feed refreshes.
  4. Inspect backend logs for webhook/email dispatch messages.
- Optional: use mock HTTP servers (e.g. `webhook.site`) for the WhatsApp/Meta URLs.

## Deliverables

- Source hosted in this repository (`backend` + `frontend`).
- Run instructions above for local demo.
- Record a short video walkthrough showing registration, ad creation, AI output, and social dispatch logs.


# ad-feed-demo-Smart-Object-
# ad-feed-demo-Smart-Object-
# ad-feed-demo-Smart-Object-
