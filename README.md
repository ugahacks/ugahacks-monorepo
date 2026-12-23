# UGAHacks monorepo

The workspace currently contains shared tooling. MyByte, Cloud Functions and SQL Connect are reserved for later phases in [TODO.md](TODO.md). No Firebase access is needed to run these checks.

## Local setup

Use Node.js 24 with Corepack. From the repository root on Windows, macOS or Linux, run

```sh
corepack pnpm install --frozen-lockfile
corepack enable --install-directory node_modules/.bin pnpm
corepack pnpm check
```

The second command creates a local pnpm launcher for Turbo and nested scripts. Repeat it if you recreate node_modules. You can skip it if pnpm is already on PATH through Corepack. The root package.json pins the pnpm version.

## Commands

Run each command with `corepack pnpm` from the root.

| Command                   | Purpose                                                                      |
| ------------------------- | ---------------------------------------------------------------------------- |
| `check`                   | Run the same checks as pull requests and pushes to main                      |
| `format:check` / `format` | Check or rewrite formatting with Prettier                                    |
| `lint`                    | Lint workspace scripts and run package lint tasks                            |
| `typecheck`               | Run package type checks                                                      |
| `test`                    | Verify both TypeScript presets and ESLint resolution, then run package tests |
| `build` / `dev`           | Build packages or start their development servers                            |

Turbo skips packages without the requested script. No application build, dev server or package test suite exists yet. To target a single package, use `corepack pnpm --filter @ugahacks/eslint-config typecheck`.

## Adding workspaces

- Use private packages named `@ugahacks/<slug>` under `apps/*`, `services/*` and `packages/*`. Reserve `@ugahacks/ugahacks-org` for the standalone site and `@ugahacks/ugahacks-org-legacy` for the old site.
- Put MyByte under `apps/mybyte`, server handlers under `services/functions` and SQL Connect definitions under `dataconnect`.
- Declare local dependencies with `workspace:*`. Commit the root pnpm-lock.yaml with dependency changes.
- Extend `@ugahacks/typescript-config/next.json` or `@ugahacks/typescript-config/node.json` from a package tsconfig. Add app-specific types, aliases and output paths locally.
- Import `@ugahacks/eslint-config` in a flat ESLint config and add framework rules locally. Declare ESLint and TypeScript in the consuming workspace.
- Provide package scripts for applicable tasks. Turbo builds upstream dependencies before consumers. Add any additional output directories to turbo.json.

## Environment configuration

Keep each app's variable names and safe sample values in a tracked `.env.example` next to its package.json. Use ignored `.env.local` files for local values where supported. Only prefix browser-safe Next.js values with `NEXT_PUBLIC_`. Keep private keys, mail credentials and service account files out of the repository.

Declare build-time environment inputs in Turbo's `env` list for the affected task before enabling cached app builds. Supply staging and production values separately. CI currently validates the workspace without deployment credentials.
