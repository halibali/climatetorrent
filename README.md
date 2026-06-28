# Climate Torrent

Climate Torrent is a gamified, low-cost, self-hostable platform for open-source engineering ideas for scalable greenhouse-gas removal. Contributors submit ideas, attach public reference links, improve compact context, run AI task prompts locally or externally, and earn reputation as ideas become more detailed, reviewed, testable, and reproducible.

## Scope

Climate Torrent is only for engineering ideas around greenhouse-gas extraction, removal, storage, and related test protocols. It excludes general activism, deforestation, overfishing, lifestyle-change campaigns, and politics.

## MVP features

- Landing page with mission, calls to action, and local-agent guidance.
- Browse, idea detail, submission, references, compact context, task cards, quests, leaderboard, profile, admin, and about pages.
- Link-only evidence model with HTTP/HTTPS references and archive-link support.
- Creator video skill for turning ideas into short YouTube explainers while storing only public video links.
- Agent task cards with compact context, selected references, copyable prompt, expected output schema, and paste-back workflow.
- Reputation points, badges, maturity progress, moderation reports, and admin review concepts.
- Prisma schema for PostgreSQL, Auth.js / NextAuth provider abstraction, Docker Compose, CI, Vitest, and Playwright.

## Local development

```bash
cp .env.example .env
npm install
npm run prisma:generate
npm run dev
```

Open http://localhost:3000.

## Database

Start PostgreSQL with Docker Compose:

```bash
docker compose up postgres
npm run prisma:migrate
npm run prisma:seed
```

Run the app and database together:

```bash
docker compose up --build
```

## Authentication

Visible sign-in and sign-up pages are available at `/auth/sign-in` and `/auth/sign-up`.

Google OAuth is enabled when `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` are present. Configure this callback URL in Google Cloud Console:

```text
http://localhost:3000/api/auth/callback/google
```

Local email/password accounts are available as the self-hosted fallback and are stored in PostgreSQL with bcrypt password hashes. Email magic links are enabled when the email server variables are present. Keep provider credentials out of source control.

## Tests

```bash
npm test
npm run typecheck
npm run lint
npm run e2e
```

Playwright will start the Next.js dev server automatically.

## Cost posture

The MVP has no mandatory paid APIs, no central AI execution, and no file uploads. Users copy prompts from task cards, run them locally or in their chosen tools, and paste structured results back.
