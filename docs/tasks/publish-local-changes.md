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
- Commit, merge, push and hosted verification follow this local validation; their actual outcome will be recorded separately.

## Release lesson

Connecting a local checkout to Netlify does not publish its uncommitted changes. Git-based deployment publishes the remote production branch. Confirm the deployment's commit matches the intended source before reporting that a local feature is online.
