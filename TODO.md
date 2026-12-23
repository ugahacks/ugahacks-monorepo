# UGAHacks monorepo and Experiential Learning

Reviewed local `master` snapshots of `ugahacks` (508e66a4), `ugahacks-backend` (c491211) and `ugahacks-org` (e977043). MyByte paths below are relative to `ugahacks-backend/projects/mybyte`. Destination paths are proposals.

**Sequence** — Start staging and CI before moving MyByte. Preserve its Next.js Pages Router and Firebase accounts. Investigate Functions immediately. Move websites independently once the workspace builds. Release EL separately from MyByte parity.

| Engineer | Primary work                     | Parallel work                                    |
| -------- | -------------------------------- | ------------------------------------------------ |
| A        | Workspace, CI, environments      | Deployment rehearsals                            |
| B        | MyByte, Firebase identity        | Student UI                                       |
| C        | Functions inventory, permissions | EL services and scanner bridge                   |
| D        | SQL Connect, rules for credit    | Historical imports and reconciliation            |
| E        | Website inventory and migration  | Partner and reviewer UI once contracts stabilize |

## 1. Resolve blockers and establish baselines · All

- [ ] A — Confirm the destination repository, protected branch, history retention and last source commits with all three maintainers.
- [ ] A — Inventory live Cloud Run revisions, Pages domains, Firebase Hosting rewrites, DNS, registry paths and GitHub environment approvals. Local workflows show intent only.
- [ ] C — Obtain deployed Functions inventory and matching source. No Functions package, `firebase.json`, `.firebaserc`, deployable Firestore rules or index manifest was found in these snapshots.
- [ ] C — Export active rules and indexes. Identify extensions, scheduled jobs and mail consumers before changing registration writes.
- [ ] B — Compare sanitized documents with `docs/firebase-collections.md`. It describes UH11 while `context/AuthContext.tsx` writes UH12 and `interfaces/event.ts` reads CAD events.
- [ ] D — Obtain approved annual EL guidelines, sample spreadsheets, partner formats and expected completion reports. These and live cloud settings were unavailable for this review.
- [ ] D — Confirm UGA eligibility checks, enrollment, qualifying sessions, thresholds, reflection rubric, deadlines, exceptions, final approver and record retention with program owners.
- [ ] E — Confirm which domains still serve `web/ugahacks-org`, standalone `ugahacks-org` and `web/myugahacks`. Record redirects and active owners before retiring anything.
- [ ] All — Capture per-app build results, current routes and representative registration, scan and report fixtures using synthetic data. Record pre-existing failures separately.

## 2. Establish the workspace and staging · A with B and E

- [x] Create private `apps/*`, `packages/*` and `services/*` workspaces. Reserve distinct names for the two `ugahacks-org` packages.
- [x] Pin pnpm with Corepack and configure Turbo, shared TypeScript presets, ESLint, Prettier and workspace tests.
- [ ] Verify MyByte and UH12 under pnpm. Resolve root Yarn 4.3 PnP, backend 4.12, standalone Yarn 1 and UH12 `catalog:` differences.
- [ ] Move UH12 catalog entries into root configuration. Include currently excluded `web/ugahacks-12` and `web/cadathon-26` only after isolated build checks.
- [ ] Select supported Node versions per build group. Test legacy Next 11/React 17 separately from Next 16/React 18–19. Keep framework versions app-local.
- [x] Establish a shared pnpm lockfile and frozen installs in `.github/workflows/ci.yml`.
- [ ] Retire duplicate npm locks, nested Yarn pins and PnP artifacts after parity.
- [ ] Apply the shared tooling to migrated apps. Keep Next-specific overrides, ESLint 8/9 configs and Tailwind 3/4 styles scoped.
- [ ] Reconcile Husky hooks, root `CODEOWNERS` and `scripts/*.sh` path assumptions. Document Windows-compatible workspace commands.
- [ ] Create isolated staging and production Firebase/GCP targets. Inventory providers, authorized domains, service accounts, mail sinks and public build variables per target.
- [ ] Scope GitHub OIDC trust to the new repository and environment. Configure required production reviewers and separate deploy identities.
- [ ] Replace echo-only test jobs in `cicd_*.yaml` with immutable install, lint, typecheck, tests and affected app builds. Include shared packages, lockfile and workflow changes.
- [ ] **Gate** — Build MyByte and a modern site independently from a clean checkout. Prove a shared change rebuilds both and a site-only change skips MyByte.

## 3. Move MyByte without changing behavior · B + A

- [ ] Move `projects/mybyte` to `apps/mybyte` with `pages/api`, public assets, docs, scripts, tests and the case-sensitive image rewrite in `next.config.js`.
- [ ] Remove the relative React types override in `tsconfig.json` after resolving React 18 types. Check Next 16, `@next/font`, Material Tailwind, QR libraries and Next 13 lint config together.
- [ ] Replace shell-specific `NODE_OPTIONS` in the dev script. Wire `node --test tests/*.test.cjs` into CI for blacklist, CAD events, organizer promotion and scanner access.
- [ ] Make `config/firebase.ts` environment-specific. Preserve `initializeAuth` persistence, popup resolver behavior and Safari long-polling settings.
- [ ] Trace `config/nodemailer.ts`, `EMAIL` and `EMAIL_PASS`. Resolve the undeclared Nodemailer dependency if active. Route staging mail to a test sink.
- [ ] Update Dockerfile COPY paths and root ignore rules. Build with root context and all required workspace manifests. Align stage and prod registry, port and service configuration.
- [ ] Fix `cicd_release.yaml` using a subdirectory context while `cicd_master.yaml` uses the root. Replace `projects/mybyte/` change detection.
- [ ] Verify `users/{uid}`, `registered.HACKS12`, UH12 registration and mail, CADathon, eSports, workshops, teams and Devpost behavior against baseline fixtures.
- [ ] **Gate** — Smoke-test desktop and mobile dashboards, Safari sign-in, QR camera access, repeated scans, Point Store balance and registration emails on isolated staging.

## 4. Recover backend services and enforce identity · C + B, parallel with 3

- [ ] Match each deployed function to source, runtime, generation, region, trigger, public URL, secrets and retries. If none exist, document that finding and skip legacy migration.
- [ ] Block replacement of any deployed function lacking source until its owner supplies a recovery plan. Preserve current triggers during discovery.
- [ ] Set up `services/functions` for TypeScript handlers and environment-specific Firebase configuration. Keep Next API routes in MyByte until their callers are verified.
- [ ] Port confirmed handlers with stable names and payloads. Replay synthetic events in staging and check that retries send only one registration email.
- [ ] Inspect `pages/api/teamConfirm.tsx` service login and mixed `users`/`team-stage` reads. Rotate embedded credentials, verify caller identity and narrow team lookups before release.
- [ ] Keep Firebase Auth UID as the EL account key. Reconcile missing `users/{uid}` profiles and provider collisions through reviewed linking. Never merge on email alone.
- [ ] Test local signup, email verification, reset, Google popup, logout, blacklist checks and existing-account access in `AuthContext.tsx`.
- [ ] Restrict role changes, attendance writes and blacklist access in tested Firestore rules. Preserve allowed profile edits and registration defaults.
- [ ] Match scanner access to `OrganizerRoute.tsx` for ADMIN and ORGANIZER. Define separate EL student, partner, reviewer and administrator permissions by organization and year.
- [ ] Verify ID tokens and current membership server-side on every privileged request. Deny self-promotion and access after revocation.
- [ ] **Gate** — Run emulator allow/deny tests and compare staging trigger outputs with the baseline. Confirm no staging action writes production data.

## 5. Define EL storage and contracts · D + C, start design during 2

- [ ] Keep Firebase Auth authoritative for identity and Firestore for existing registrations, scan records and points. Store EL decisions and progress in PostgreSQL.
- [ ] Validate [Firebase SQL Connect](https://firebase.google.com/docs/sql-connect) with a staging Cloud SQL PostgreSQL instance. Confirm region, cost, IAM, backups and restore ownership.
- [ ] Prove a UID-scoped read, an organization-scoped operation and atomic attendance plus audit writes before committing to the connector design.
- [ ] Version schema, migrations, connector queries and generated TypeScript bindings. Restrict privileged mutations to trusted services and test direct client denial.
- [ ] Model editions, versioned requirements, UID enrollments, organizations, memberships, sessions and source-event mappings. Pin each enrollment to its published rules.
- [ ] Model attendance, reflection revisions, review decisions, overrides, completion records, import batches, key metadata and append-only audit entries.
- [ ] Enforce unique enrollment per UID and edition, unique credit per enrollment and session, and unique source identifiers. Index organization, year and review queues.
- [ ] Share validated request, response and error types in `packages/el-contracts`. Keep database credentials and privileged SDKs out of browser packages.
- [ ] **Gate** — Apply migrations to empty and populated staging databases. Regenerate bindings, test cross-organization denial and restore a backup.

## 6. Build EL workflows · C + D

- [ ] Add annual requirement drafting, preview and publication. Validate categories, minimums, time zones, deadlines and effective versions.
- [ ] Read `elCreditInterest` from UH12 registration as Yes, No or blank per `enums/registerEnums.ts`. Handle legacy booleans and require explicit eligibility and enrollment.
- [ ] Create and cancel organization-owned sessions. Map eligible Firestore events by full source path, including `CAD-events/{eventId}/attendance/{uid}` and verified historical collections.
- [ ] Feed scans, CSV, API and corrections through one validator for UID, enrollment, organization, session, date and eligibility. Return accepted, duplicate or rejected outcomes.
- [ ] Make scan ingestion replayable with source IDs and reconciliation. Exclude Point Store `times` multipliers from EL credit. Preserve `getPoints` behavior.
- [ ] Implement reflection draft, submission, revision request, resubmission and approval with timestamps and retained prior versions.
- [ ] Compute progress from validated attendance, approved reflections and applicable rules. Explain missing requirements and test boundary cases.
- [ ] Require a reason for corrections, overrides and revocations. Record actor, scope, time, source and before/after changes atomically without logging keys or reflection bodies.
- [ ] Recalculate after corrections and flag affected approvals. Record final reviewer, rule version and verification date. Restrict completion lookup and CSV reports to approved audiences.
- [ ] **Gate** — Replay simultaneous scan and CSV submissions for one session. Confirm one credit, unchanged points and a traceable result after correction.

## 7. Deliver MyByte screens and partner integrations · B + E + C

Start UI fixtures after phase 5 contracts. Connect each screen as phase 6 operations land.

- [ ] B — Add EL navigation to `pages/dashboard.tsx` and `components/MobileDashboard.tsx`. Show enrollment, edition, progress, missing items, attendance history and verification status.
- [ ] B — Add accessible reflection editing, save status, deadline feedback, submission confirmation and reviewer comments. Test keyboard and mobile use.
- [ ] E — Build partner dashboards for assigned organizations, event management, scoped rosters, attendance totals and import history.
- [ ] E — Add reviewer queues by year and status, evidence review, revision requests, approvals, corrections, audit history and restricted report downloads.
- [ ] E — Give administrators membership management, annual rule preview and publication controls. Show explicit denied and expired-session states.
- [ ] C — Issue scoped organization keys once, store digests, support rotation and revocation, rate-limit requests and record key ID and last use.
- [ ] C — Publish a versioned attendance endpoint with idempotency, bounded batches and per-row errors. Derive organization from the key.
- [ ] E + C — Supply a CSV template, size and header checks, dry-run preview, duplicate summary, explicit commit and safe downloadable error rows.
- [ ] **Gate** — Pilot with two synthetic partners. Verify revoked keys fail, cross-partner reads and writes fail, and student, partner and reviewer totals agree.

## 8. Migrate historical records · D with program owners

- [ ] Inventory restricted source sheets by year, owner, time zone and columns. Record source checksums and approved retention dates.
- [ ] Map historical events, rules, attendance, reflections and signed decisions. Preserve original row references and distinguish missing evidence from failed requirements.
- [ ] Match trusted UIDs first. Queue ambiguous, unmatched and duplicate identities for manual resolution without creating new Firebase accounts.
- [ ] Dry-run through the shared validator. Compare accepted, rejected and duplicate counts by year and organization with source totals.
- [ ] **Gate** — Rerun the same batch with zero new credits. Rehearse batch reversal, reconcile sampled completions and obtain owner sign-off before production import.

## 9. Move websites independently · E + A, parallel after 2

- [ ] Migrate `ugahacks-org/src/app` separately from legacy `web/ugahacks-org`. Preserve `CNAME` for `ugahacks.com`, contact routes and EL guidelines in navbar and footer.
- [ ] Adapt `.github/workflows/nextjs.yml` to the workspace. Verify Pages configuration produces the expected `out` artifact despite empty `next.config.ts`. Replace `next lint` with the ESLint CLI.
- [ ] Move `ugahacks-12` and `cadathon-26` first among event sites. Preserve the UH12 Docker port 8080 smoke test and reviewed manual production release in `ugahacks_12.yaml`.
- [ ] Move `ugahacks-11`, `ugahacks-x`, `ugahacks-9`, `makeathon-2` and `makeathon-3`. Check API redirects, registration links and stray `web/make-3` assets.
- [ ] Migrate or explicitly archive `ugahacks-6`, `ugahacks-7`, `ugahacks-8`, `makeathon-8` and legacy `ugahacks-org` with owner approval. Preserve historical URLs.
- [ ] Review `myugahacks/pages/api/auth/[...nextauth].ts` and provider variables separately. Confirm active users and callbacks before any NextAuth retirement.
- [ ] Replace mixed registry references and per-site hardcoded deployment jobs with an app-to-service map. Preserve each verified region, runtime and domain.
- [ ] **Gate per site** — Test deep links, assets, mobile layout, APIs, MyByte links and rollback. Verify deploying one site leaves other services unchanged.

## 10. Release and hand over · All

- [ ] A — Rehearse staging promotion with required reviewers, immutable image digests and environment-specific Firebase configuration. Verify failed checks block deployment.
- [ ] B + C — Run full registration-to-scan and enrollment-to-verification tests, including offline retries, invalid roles and simultaneous reviewer edits.
- [ ] D — Load-test peak scanning and large imports. Reconcile SQL totals against Firestore and source sheets. Verify logs omit student content and credentials.
- [ ] A — Record rollback owners, previous revisions, Pages artifacts, rules, connector versions and restore points. Agree on error and mismatch thresholds for stopping rollout.
- [ ] A + B — Switch MyByte with EL disabled. Verify existing sessions, registration mail, scanner and points before enabling new workflows.
- [ ] C + D — Apply backward-compatible schema changes, deploy services with one active consumer per trigger, import approved batches and reconcile final deltas.
- [ ] B + E — Enable one edition and partner first. Verify a real approved completion with the program owner before wider release.
- [ ] **Final gate** — Monitor authentication, duplicate mail, scan lag, import failures and credit discrepancies. If thresholds fail, pause ingestion, disable EL and restore affected revisions.
- [ ] A — Disable superseded workflows after each successful handoff. Update runbooks, owners and recovery instructions before archiving old repositories.

## Optional after parity

- [ ] Extract repeated event cards and navigation only where React and styling requirements match.
- [ ] Consolidate mirrored blacklist normalization in `util/blacklist.ts` and `scripts/blacklist-user.cjs` while preserving standalone Cloud Shell use.
- [ ] Evaluate legacy framework upgrades and build caching separately from migration releases.
