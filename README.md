# ugahacks-monorepo
Unified hacks monorepo

## Workspace layout

This pnpm workspace reserves paths for the migration. See [TODO.md](TODO.md) for the migration plan.

| Path | Purpose |
| --- | --- |
| `apps/mybyte/` | MyByte application |
| `packages/typescript-config/` | Shared TypeScript presets extending the root defaults |
| `packages/eslint-config/` | Shared lint configuration |
| `services/functions/` | Firebase Cloud Functions |
| `dataconnect/` | SQL Connect schema and connectors |
| `scripts/` | Development and migration scripts |
| `docs/` | Architecture and operations documentation |
| `.github/workflows/` | CI and deployment workflows |

The directories are placeholders. No application or build scripts are installed yet.
The empty `firebase.json` declares no deployment targets.
