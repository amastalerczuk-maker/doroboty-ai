# Deploy Pilot — Netlify preparation

## Intent and acceptance criteria

Connect the current local prototype to the user's Netlify project and establish its publication requirements. Publish a static HTTPS URL when the destination is established.

- Use Node.js 24, npm and the existing lockfile.
- Build with `npm run build`; publish only `dist/` or the verified release artifact's `site/` contents.
- Keep Netlify's local project state ignored by Git.
- No environment variables, secrets, database or backend are required.
- Preserve hash routing and browser-local scenario storage.
- Run `./scripts/verify` and separately review the deployment configuration.
- Record the project connection, actual checks and publication outcome below.

## Initial findings

- Application root: `doroboty-ai/`, a standalone Git repository using React, TypeScript and Vite.
- Git remote: `https://github.com/amastalerczuk-maker/doroboty-ai.git`; existing uncommitted work must be preserved.
- Netlify returned no projects on the connected account. The user confirmed that this is their only account and a new project is needed.
- `netlify.toml` sets the build command, publish directory and Node version. Hash routes require no SPA fallback rewrite.
- `.netlify/` is excluded from Git; local linking metadata must remain private to this checkout.
- FEATURES.md was reviewed. Deployment preparation does not change application behavior, so the register needs no update.

## Validation and outcome

- Created project `doroboty-ai-pilot-zceb` in team `amastalerczuk-maker`. The requested name `doroboty-ai-pilot` was unavailable.
- Site ID: `aad17638-8a11-4012-a534-78cd707c0c5f`. The local folder is linked through ignored `.netlify/state.json`.
- Dashboard: https://app.netlify.com/projects/doroboty-ai-pilot-zceb
- The project initially required Netlify team login for all deploys. Public access was subsequently enabled as recorded below.
- `./scripts/verify` passed formatting, design-system integrity and its six component tests, lint, type checking, 31 unit tests, baseline packet checks, release inventory test and the static build. Its browser phase initially stopped because the sandbox blocked port 3106.
- Re-ran only the browser phase with permission to start its local server: `PLAYWRIGHT_USE_CHROME=1 npm run test:e2e`. All 40 tests passed using the installed Google Chrome, including desktop/mobile, keyboard, storage recovery, application/employer journeys and accessibility checks.
- The build reports a non-blocking JavaScript chunk-size warning (638.65 kB, 209.79 kB gzip). Dependency comment annotations were stripped by Rollup; the build completed.
- Reviewed `netlify.toml` properties and types against the downloaded official Netlify JSON schema and validated the configured values with Ajv. `git diff --check` passed.
- Prepared a verified release outside the repository at `../deploy-pilot-release-2026-12-18/`: 35 static files, 15,873,443 bytes, build ID `eefb69cf38f01befb81097f6573621f1788eb99ee4092948eec38079c4302972`. Only `site/` is publishable.
- Separate configuration review: Node 24 agrees with `.nvmrc`; `dist` is the actual Vite output; routing uses hashes; `.netlify/` is ignored; source/history are excluded from the static artifact; existing uncommitted changes were preserved.
- At the end of the initial preparation step, no application files had been uploaded and GitHub continuous deployment had not been enabled. The follow-up below supersedes that status.

## GitHub continuous deployment follow-up — 2026-12-18

The user requested connecting the existing GitHub repository and checking automatic deployments. They completed Netlify sign-in and explicitly approved Netlify's GitHub access. Acceptance criteria: retain the existing project, connect the intended repository, use `main` for production, verify build and publication settings, and inspect an actual deployment.

- Connected `https://github.com/amastalerczuk-maker/doroboty-ai` through the existing project's repository configuration. No new project or repository was created.
- Verified the saved connected-repository URL, enabled builds, production branch `main`, `npm run build`, `dist`, Node 24.x LTS, enabled pull request previews and enabled auto publishing in the Netlify dashboard.
- Linking started production deploy `6b25938abfee83e1c71a8713` from commit `81682a81c186e9065ec8fab4d7bd368556fdfe6a`. The Netlify API reports `state: ready`, `context: production`, `manual_deploy: false`, no error, and a publication timestamp of `2026-12-18T20:12:25.806Z` (21:12 Warsaw time).
- Verified https://doroboty-ai-pilot-zceb.netlify.app in the authenticated browser: the homepage renders, the AI Product Manager offer opens, and reloading its hash URL preserves the offer page.
- At this stage, access remained private to the Netlify team; the browser initially redirected through team protection and the project API confirmed team login applied to all deploys. Public access was enabled in the later follow-up below.
- No synthetic test commit was pushed. Automatic deployment configuration and the initial Git-backed build were verified; a subsequent webhook-triggered push has not been exercised separately.
- Existing uncommitted local product changes and the local deployment configuration were preserved and not committed, merged or pushed. The published GitHub commit is distinct from the locally verified release artifact recorded above.
- This follow-up changed hosting configuration and documentation only. FEATURES.md requires no application-behavior update; the prior local verification results are not presented as tests of the older hosted commit.

## Public access follow-up — 2026-12-18

The user explicitly approved disabling Netlify login for production and previews so anyone with the link can open the application.

- Updated visitor access for this project: password disabled, SSO team login disabled, scope all deploys. Read-back confirmed both protections are disabled.
- Independently fetched the production homepage, `main` alias and exact deployment permalink using a fresh Python HTTP client with no cookies, credentials or Netlify session. All returned HTTP 200 without leaving their original host or redirecting to a login page.
- Verified the returned HTML contains the React root and module script. Production JavaScript and CSS assets returned HTTP 200 with appropriate content types.
- Public production URL: https://doroboty-ai-pilot-zceb.netlify.app/
- No application source changes, commits or new builds were needed. The deployed commit remains `81682a81c186e9065ec8fab4d7bd368556fdfe6a`; existing local changes remain unpushed.
- This check verifies anonymous HTTP access and delivery of application assets. The preceding authenticated browser smoke test covered rendering and offer-link refresh. The full local test suite was not rerun for an access-setting/documentation-only change.
