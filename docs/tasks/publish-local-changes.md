# Publish local Case Forge, Launch Inspector and Deploy Pilot changes

## Intent and acceptance criteria

The user explicitly requested committing the current local changes, merging them into `main`, pushing to GitHub and verifying that Netlify publishes the updated application with the Case Forge Project tab.

- Preserve and include the existing Case Forge feature, Launch Inspector repairs and Netlify deployment configuration/documentation.
- Fetch the latest remote branch and review differences before merging. Do not overwrite remote work or force-push.
- Run `./scripts/verify` using Node 24 and the installed Chrome, and separately review the changes before merging.
- Keep `.netlify/`, local artifacts, dependencies and environment files out of the commit.
- Push the updated `main` and verify a successful automatic Netlify production deployment for its actual commit.
- Verify the public recruiter example, Project tab, expandable source content and reloading the application online. Preserve the user's browser-local scenario.

## Validation and outcome

- Fetched `origin` and confirmed the local branch and remote `main` both start at `81682a8`, with no divergence or new remote work.
- Full `PLAYWRIGHT_USE_CHROME=1 ./scripts/verify` passed using official Node 24: formatting, unchanged 67-file design kit and six kit tests, lint, types, 31 unit tests, baseline packet checks, release-integrity test, static build and all 40 browser tests. The Case Forge scenario verifies source tracing, role-specific visibility, keyboard interaction, note retention and narrow layouts.
- Separate pre-merge review covered the staged product and infrastructure changes: Project content is restricted to the matching synthetic Marek application and original submitted sources; candidate and modified-snapshot views do not receive it. Person selection preserves the internal target. Diagnostics omit free text and are bounded; recovery preserves saved data. Release packaging and Netlify settings remain static-only.
- Reviewed the staged file list and confirmed `.netlify/`, `node_modules/`, `dist/` and `artifacts/` remain ignored. `git diff --cached --check` passed. No design-kit files changed. FEATURES.md already records the Case Forge and Launch Inspector runtime behavior.
- Committed the reviewed changes as `007c70d5aa3f7d9fd3bc77c315d2ec673b9ef023` on `codex/launch-inspector-repairs`, fast-forwarded local `main` and pushed it to `origin/main` without force. The user completed GitHub CLI authorization when the initial HTTPS push lacked terminal credentials.
- The GitHub push automatically triggered production deploy `6b2598a221a9c02e604931db`. Netlify reports `ready`, the matching commit `007c70d5aa3f7d9fd3bc77c315d2ec673b9ef023`, production context and publication at `2026-12-18T20:33:57.108Z` (21:33 Warsaw time).
- Verified the actual production URL `https://doroboty-ai-pilot-zceb.netlify.app/#/app/kandydaci/application-example` in the browser as the existing Karolina persona. The Project tab opens the automation project, contribution, 25% claim and interview questions. Both submitted-answer and CV sources expand and display their original text. Reloading the direct application URL retains the recruiter record and the Project tab can be reopened. No scenario reset, import or recruiting decision was performed.
- The browser was left on the working Project tab. Existing browser-local scenario data was preserved. This evidence documents the product deployment; a documentation-only follow-up records these results without changing the app bundle.
- A separate HTTP client with no cookies or credentials received HTTP 200 from the production homepage. Its published JavaScript and CSS matched the locally tested files byte-for-byte (`index-BsI7AB5A.js`, SHA-256 `53ee446f4cc9a7b5ea8483df788f2589091f89e457053a0e8d3343c2b7cc8892`; `index-n7Q4Fp1E.css`, SHA-256 `6e10128432299b5ee5b4e1d369be14acf5fc4d63e9e14af480549d7066464196`).

## Release lesson

Connecting a local checkout to Netlify does not publish its uncommitted changes. Git-based deployment publishes the remote production branch. Confirm the deployment's commit matches the intended source before reporting that a local feature is online.
