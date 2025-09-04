# Linkbird.ai – Platform UI Replication

A modern Next.js 15 application that replicates the Leads and Campaigns sections of Linkbird.ai with an application shell, authentication, infinite data tables, and a clean, responsive UI.
It uses shadcn/ui for components, Drizzle ORM with PostgreSQL, Better Auth for email/password and Google OAuth, TanStack Query for server state, and Zustand for lightweight client state.

## Features

- Global app shell with top bar, collapsible sidebar, breadcrumbs, and consistent spacing and type scale.
- Authentication: email/password, Google OAuth, protected routes via middleware, session management, and logout.
- Leads: infinitely scrollable table, search and filter chips, selection with bulk-ready state, and a detail side sheet with smooth interactions.
- Campaigns: sortable table, status filters, success rate calculation, progress bars, and color-coded statuses.
- Data: PostgreSQL with Drizzle ORM schemas for Campaigns and Leads, plus query optimizations and indexing guidance.
- State: TanStack Query for fetching, infinite scroll, caching, and refetching; Zustand for UI, filters, and selection.
- UI/UX: shadcn/ui primitives, Tailwind design tokens, hover/focus states, skeletons/spinners, and responsive patterns.

## Tech Stack

- Next.js 15 with App Router and Middleware for SPA-like routing and route protection.
- Tailwind CSS + shadcn/ui for styling and accessible, composable components.
- PostgreSQL + Drizzle ORM for type-safe SQL and migrations.
- Better Auth for credentials and Google OAuth authentication.
- TanStack Query for server state and infinite queries.
- Zustand for client-side UI and selection state.

## Project Structure

The project follows a scalable App Router layout with colocated routes, providers, and feature folders for leads and campaigns.
A high-level tree is shown below, with components grouped by domain and server-side code isolated under server/.

```
app/
  (auth)/login/page.tsx
  (auth)/register/page.tsx
  (app)/layout.tsx
  (app)/page.tsx
  (app)/leads/page.tsx
  (app)/campaigns/page.tsx
  (app)/settings/page.tsx
  api/
    auth/{login,register,session,google,logout}/route.ts
    leads/{route.ts,[id]/route.ts}
    campaigns/{route.ts,[id]/route.ts}
components/
  app/{AppSidebar,AppTopbar,AppBreadcrumbs}.tsx
  leads/{LeadsTable,LeadDetailSheet}.tsx
  campaigns/{CampaignsTable}.tsx
  providers/{QueryProvider,ThemeProvider,ToasterProvider}.tsx
  ui/*  (shadcn components)
lib/{utils.ts,fetcher.ts,auth.ts,validations.ts}
server/{db.ts,schema/*.ts}
store/{ui.ts,filters.ts,selection.ts}
styles/tailwind.css
drizzle.config.ts
middleware.ts
tailwind.config.ts
postcss.config.js
tsconfig.json
```


## Prerequisites

- Node.js LTS and a PostgreSQL instance reachable from local and deployment environments.
- Google Cloud OAuth credentials (Client ID and Secret) configured to allow the app’s redirect URI for local and deployment domains.

## Getting Started

1) Install dependencies.
```bash
pnpm install
# or npm install / yarn
```
2) Copy environment and configure values.
```bash
cp .env.example .env.local
```
3) Generate and run database migrations.
```bash
pnpm db:generate
pnpm db:migrate
```
4) Start the development server.
```bash
pnpm dev
```
5) Open the local URL printed in the terminal and register or log in to access protected pages.

## Environment Variables

Set the following in .env.local before running the app.
- APP_URL, NEXT_PUBLIC_APP_URL: local or deployed base URL for callbacks and absolute fetches.
- DATABASE_URL or discrete DB_* credentials for Drizzle and pg Pool connectivity.
- BETTER_AUTH_SECRET, BETTER_AUTH_URL for session crypto and absolute callback URLs.
- GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET with redirect URI set to /api/auth/google in the cloud console.

## Database and Migrations

The app uses Drizzle ORM with PostgreSQL, with schema files under server/schema and a drizzle.config.ts for generation and migrations.
Run generate to emit SQL, then migrate to apply changes to the target database used by your runtime.

Common commands:
```bash
pnpm db:generate   # emit SQL to drizzle/ based on server/schema
pnpm db:migrate    # apply migrations to DATABASE_URL
```

## Authentication

- Email/Password: simple registration and login endpoints under app/api/auth that set and clear a secure session cookie.
- Google OAuth: the /api/auth/google route initiates and completes the code flow, then establishes a session via Better Auth.
- Protected Routes: middleware checks the session cookie and redirects unauthenticated users to /(auth)/login with a next parameter.

Notes: Ensure redirect URIs match the environment (local and production) and enable offline access if refresh tokens are required.

## Leads Module

- Infinite Table: useInfiniteQuery drives cursor pagination with getNextPageParam and an intersection observer sentinel to fetch more rows.
- Filters and Search: Zustand stores track query, status filters, and campaign filters as chip-like state applied to the query key.
- Detail Side Sheet: row click opens a slide-in panel with contact details, campaign info, and actions to contact or update status.

API endpoints:
- GET /api/leads: q, status, campaignId, and cursor parameters return { items, nextCursor } for infinite queries.
- GET /api/leads/[id]: returns a single lead with campaign join fields for the side sheet display.
- PATCH /api/leads/[id]: updates lead status with inline validation and proper error codes.

## Campaigns Module

- Table: sortable columns for name, status, totals, and created date with client-side sort toggles per header.
- Progress: response rate computed as successLeads/totalLeads and visualized with color-coded progress bars by campaign status.

API endpoints:
- GET /api/campaigns: lists campaigns ordered by created date.
- PATCH /api/campaigns/[id]: updates campaign status with validation.
- DELETE /api/campaigns/[id]: removes a campaign and cascades to leads via FK rules.

## State Management

- TanStack Query: centralized server state with caching, background refetching, optimistic update patterns, and infinite queries for large lead sets.
- Zustand: small stores for UI (sidebar collapsed), selections, and filter/search states decoupled from server data.

## UI/UX and Components

- shadcn/ui: locally generated primitives in components/ui ensure accessibility, composability, and consistent design tokens.
- Tailwind: a minimal theme extension adds brand color and class-based dark mode, with utilities for responsive layout.

## Accessibility and UX

- Keyboard and Screen Reader: semantic markup and aria labels in interactive elements, with focus rings and visible states.
- Feedback: skeletons/spinners for loading, non-blocking success toasts, and clear error states with retry guidance.

## Scripts

- pnpm dev: start the dev server with hot reload.
- pnpm build: compile the app and emit DB artifacts, followed by migrations if desired in CI.
- pnpm start: run the production server after a successful build.
- pnpm db:generate, pnpm db:migrate: manage Drizzle migrations.

## Deployment

- Build: ensure build emits and migrations run against the target database before first boot.
- Env Vars: set APP_URL, BETTER_AUTH_SECRET, Google OAuth credentials, and database variables in the target environment.
- Middleware and OAuth: production domains must be registered in OAuth and session settings for correct redirects.

## Troubleshooting

- OAuth callback mismatch: verify redirect URI configuration and environment APP_URL values for both local and production.
- Database connection errors: confirm DATABASE_URL format, credentials, and that migrations have been applied.
- Infinite query not advancing: ensure API returns a stable nextCursor and that the intersection observer sentinel is rendered.

## Development Notes

- Code Quality: leverage TypeScript types from Drizzle, React, and stores for safe refactors and future API evolution.
- Performance: paginate via cursors, memoize heavy components, and defer non-critical refetches to background.

