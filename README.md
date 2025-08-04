# AI QSR Platform

A monorepo containing the AI-powered QSR (Quick Service Restaurant) platform built with Next.js and FastAPI.

## Architecture

This is a monorepo workspace managed by Turbo, containing:

- **apps/web** - Next.js frontend application
- **apps/api** - FastAPI backend application with multi-tenant support
- **libs/** - Shared libraries and utilities

## Development Setup

### Prerequisites

- Node.js >= 18.0.0
- npm >= 8.0.0
- Docker Desktop (for Supabase local development)
- Python 3.12+ (for FastAPI)

### Getting Started

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Set up local subdomains (see hosts-setup.md):**

   - Add `127.0.0.1 tacos.localhost` to your hosts file
   - Add `127.0.0.1 pizza.localhost` to your hosts file

3. **Start development environment:**

   ```bash
   # Start Supabase (requires Docker Desktop running)
   npm run supabase:start

   # Start web app
   npm run dev:web    # Next.js on port 3000

   # Start API (choose one):
   npm run dev:api         # Direct Python (needs Python setup)
   npm run dev:docker      # Docker container (recommended)
   ```

4. **Test multi-tenant functionality:**
   - Visit: http://tacos.localhost:3000 → "Hello tenant tacos"
   - Visit: http://pizza.localhost:3000 → "Hello tenant pizza"
   - API: `curl -H "x-tenant-slug: tacos" localhost:8000/hello`

### Available Scripts

**Development:**

- `npm run dev:web` - Next.js frontend (port 3000)
- `npm run dev:api` - FastAPI backend (port 8000)
- `npm run dev:docker` - Start FastAPI in Docker
- `npm run dev:full` - Full stack with Docker

**Supabase:**

- `npm run supabase:start` - Start local Supabase
- `npm run supabase:stop` - Stop Supabase
- `npm run supabase:status` - Check status

**Database:**

- `npm run drizzle:generate` - Generate migrations
- `npm run drizzle:migrate` - Run migrations

## Workspace Structure

```
ai-qsr-platform/
├── apps/
│   ├── web/          # Next.js frontend
│   └── api/          # FastAPI backend (to be implemented)
├── libs/             # Shared libraries
├── package.json      # Root package.json with workspaces
├── turbo.json        # Turbo configuration
└── README.md         # This file
```

## Tech Stack

- **Frontend:** Next.js, TypeScript, Tailwind CSS
- **Backend:** FastAPI, Python (to be implemented)
- **Database:** Supabase (PostgreSQL)
- **Build System:** Turbo (monorepo)
- **Package Manager:** npm workspaces

## Commands Reference

### Turbo Commands

- `turbo run dev` - Run dev script in all packages
- `turbo run build` - Build all packages
- `turbo run lint` - Lint all packages

### Supabase Commands

- `npm run supabase` - Access Supabase CLI
- `npx supabase --help` - Show all Supabase commands

## Contributing

1. Make sure all tests pass: `npm run test`
2. Ensure code is linted: `npm run lint`
3. Build the project: `npm run build`
