# goo

goo is an English-language reference search for common car symptoms and fault codes. It serves curated guides through a small API backed by PostgreSQL; it is not a live web search engine or a substitute for a qualified mechanic.

## Technology

- React and Vite frontend in `artifacts/goo-car-search`
- Express API in `artifacts/api-server` for the Replit preview
- Vercel function in `api/faults.ts` for a GitHub-connected Vercel deployment
- PostgreSQL data access behind the `FaultDataSource` interface
- OpenAPI-generated request validation and React Query client

PostgreSQL is the configured provider. To add another database, implement `FaultDataSource` for that provider and select it in the data-source factory. The current code is not a universal adapter for arbitrary database engines.

## Local setup

Use Node.js 22 or later and pnpm 10.26.1. Keep database URLs in a local `.env` file or your deployment's secret settings; never commit them.

```sh
pnpm install
cp .env.example .env
# Set DATABASE_URL in .env before connecting to PostgreSQL.
pnpm --filter @workspace/db run push
pnpm --filter @workspace/scripts run seed:faults
```

To run outside Replit, start the API and frontend in separate terminals:

```sh
pnpm --filter @workspace/api-server run dev
pnpm --filter @workspace/goo-car-search run dev
```

The Replit workspace already supplies a development PostgreSQL database and manages the API and web workflows. The schema-push command above targets the configured development database; do not run it against production as part of a deployment build.

## Deploy from GitHub to Vercel

The repository is configured for a Vercel project rooted at the workspace root (`.`), not the frontend subdirectory. The root `vercel.json` sets the pnpm install command, a targeted goo build, the static output directory, and an SPA fallback while leaving `/api/*` for serverless functions.

1. Push the repository to GitHub and import it into Vercel.
2. Keep the Vercel Root Directory set to the repository root.
3. Add `DATABASE_URL` in Vercel Project Settings → Environment Variables. It must point to a PostgreSQL database reachable from Vercel. Use a provider-approved connection string and TLS settings.
4. Create the `car_faults` table and seed its guides in the selected database before serving traffic:

   ```sh
   pnpm --filter @workspace/db run push
   pnpm --filter @workspace/scripts run seed:faults
   ```

5. Deploy. GitHub Actions runs the workspace typecheck and build on pushes and pull requests.

The project does not link GitHub or Vercel accounts, create a production database, or configure deployment credentials automatically. Keep credentials in Vercel's environment settings, not in GitHub files.

## API

`GET /api/faults` returns the guides. Optional query parameters are:

- `q` — matches guide titles, categories, summaries, symptoms, causes, checks, aliases, and diagnostic codes
- `category` — one of the categories defined in the OpenAPI contract
- `urgency` — `Stop safely`, `Address soon`, or `Monitor`

The OpenAPI contract in `lib/api-spec/openapi.yaml` is the source for API validation and the frontend client. After editing it, regenerate clients with:

```sh
pnpm --filter @workspace/api-spec run codegen
```
