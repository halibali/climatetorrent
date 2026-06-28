# Climate Torrent MVP Plan

## Product summary

Climate Torrent is a low-cost, self-hostable platform for open-source engineering ideas focused only on greenhouse-gas extraction, removal, and storage. It behaves like a lightweight "torrent page for saving the world": users submit ideas, link public evidence instead of uploading files, pick concrete tasks, run AI prompts locally or externally, and paste structured results back into the platform.

The MVP avoids mandatory paid APIs, central AI execution, and file storage. It emphasizes link-based evidence, compact context, testability, red-team critique, reputation, and idea maturity.

## MVP user stories

- As a visitor, I can understand the mission and browse greenhouse-gas removal ideas.
- As a contributor, I can submit a basic idea with target gas, mechanism, risks, evidence links, and desired next tasks.
- As a contributor, I can add public reference links and see that external availability is not guaranteed.
- As an idea creator, I can copy a video-creation brief, make a short explainer with my own tools, upload it to YouTube, and store the public link on my idea.
- As a contributor, I can pick an agent task card, copy a prompt, run it in my own AI tool, and paste back the result.
- As a reviewer, I can critique an idea, mark assumptions as failed with evidence, and help improve compact context.
- As a moderator, I can review contributions, revoke points, validate bonuses, and triage reports.
- As a user, I can earn pending and accepted reputation, badges, and leaderboard placement.
- As a user, I can sign in with Google OAuth when configured or create a local database account when OAuth setup is not available.
- As an operator, I can self-host the app with Docker Compose on PostgreSQL without paid services.

## File tree

```text
.
├── .github/workflows/ci.yml
├── docs/implementation-plan.md
├── prisma/schema.prisma
├── prisma/seed.ts
├── public/
├── src/app/
│   ├── api/auth/[...nextauth]/route.ts
│   ├── ideas/
│   ├── quests/
│   ├── leaderboard/
│   ├── profile/[username]/
│   ├── admin/
│   ├── about/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── src/components/
├── src/i18n/
├── src/lib/auth/
├── src/lib/domain/
├── src/lib/sample-data.ts
├── tests/e2e/
└── vitest.config.ts
```

## Data model plan

- `User`, `Profile`, `Account`, `Session`, and `VerificationToken` support Auth.js / NextAuth with Google, email, and credentials-ready authentication.
- `Idea` stores the core engineering proposal, target gas, mechanism, scale rationale, risks, unverified claim state, maturity level, and impact score.
- `Idea` also stores plain-language pitch fields, an optional YouTube explainer URL, and a reusable video brief so non-specialists can understand the idea quickly.
- `IdeaVersion` stores snapshots for auditable changes.
- `ReferenceLink` stores HTTP/HTTPS evidence links only, plus source type, archive URL, and supported claim.
- `Contribution` and `ContributionReview` track point-earning actions, pending status, admin validation, revocation, and review history.
- `AgentTask` and `AgentOutput` support local-agent workflows with compact context snapshots, selected references, copyable prompts, expected output formats, and paste-back results.
- `CompactContext` stores current and previous context versions with a configurable character limit.
- `Vote`, `Badge`, `UserBadge`, `Report`, and `LocaleString` cover discovery signals, gamification, moderation, and localization.

## Test plan

- Unit tests drive the domain logic for points, badge assignment, maturity calculation, contribution validation, reference-link validation, compact context generation, prompt generation, permissions, rate limiting, and localization loading.
- Playwright smoke tests verify the landing page, idea discovery, idea detail, task prompt workflow, and leaderboard render.
- CI runs install, Prisma generation, typecheck, lint, Vitest, Playwright, Next.js build, and Docker image build.
- Manual QA should verify Docker Compose startup, OAuth environment configuration, email/magic-link configuration, seeded data, and admin moderation flows.
