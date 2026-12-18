# Local release and recovery guide

Hosting and publication are explicitly deferred for the Launch Inspector exercise. This guide prepares a portable static artifact and a recovery procedure; it does not prove a public deployment. The owner is the person running these tests, contacted through the existing channel used to invite testers. The first round is up to ten testers, using synthetic data and one editing tab per person.

## Prepare a known version

1. Use a full official Node.js 24 installation and npm. The Node binary embedded in a desktop application may reject native dependencies on macOS.
2. Run `npm ci` on a fresh checkout, then `./scripts/verify`. The checks build the static application and run browser journeys. Use a provisioned Playwright Chromium; where only local Chrome is available, `PLAYWRIGHT_USE_CHROME=1 ./scripts/verify` selects it without installing tools.
3. Run `npm run package:release -- /absolute/new/output-directory`. It builds again, creates `site/` plus `release-manifest.json`, and verifies an exact file/hash inventory. A new destination is required; an older artifact is never overwritten. The manifest's buildId identifies the static bytes. Retain the matching source snapshot/commit separately; a build ID alone does not reconstruct sources.
4. Check an existing artifact with `node scripts/package-release.mjs --verify /absolute/output-directory`.
5. Keep the last working artifact as well as the new one. Only the contents of `site/` are candidates for eventual static hosting. Never publish source files, docs/source, Git history, node_modules or a Vite development/preview server. Participant source distribution separately uses `package:participant`.

The initial audit's build and the repaired build are retained locally under ignored artifacts/launch-inspector/. Task evidence records their hashes and the rollback trial. These artifacts are not included in the participant source package and are not permanent remote backups.

## Local smoke check before admitting testers

The owner runs these checks using only synthetic data:

1. Serve the selected `site/` folder over local HTTP, for example `python3 -m http.server 4173 --bind 127.0.0.1 --directory /absolute/output-directory/site`. Do not open index.html with file://.
2. Open the home page and a copied `/#/oferty/ai-product-manager` link. Refresh it, check fonts/images, and open a sample CV.
3. Select an employer, publish a test job, switch to a candidate, save a draft and submit an approved application. Return as the employer, record the next stage and refresh. Read the result as the candidate.
4. Export the scenario and restore it in a separate clean browser session; check its profile, applications and stage history.
5. Check the company page, help page and navigation with a keyboard and a 320px-wide viewport. Confirm no unexpected external requests or blank screens.
6. Stop admission or switch back to the last working artifact if core navigation, submission, stored data or bundled assets fail. A diagnostic entry is a prompt to inspect its cause, not an instruction to reset data.

After hosting is chosen, add the provider's actual upload, version-selection, HTTPS, log access and alert-delivery steps. Repeat this smoke check at the exact public URL. A local pass cannot establish those facts.

## Return to a previous static version

1. Ask testers to pause editing. Before any attempt to repair a scenario, export it. If the screen has crashed, use “Pobierz ostatni zapis”; this contains the latest persisted bytes and may omit unsaved in-memory changes. Keep this recovery file private.
2. Verify both retained artifacts with the command above. Stop the local static server, then restart it with the previous artifact's `site/` at the **same origin and port**. Do not copy previous source code over newer data or reset localStorage.
3. Refresh, open the saved application and compare its fields and stage history. Current releases keep the version-1 scenario schema. Any future schema change requires an isolated compatibility/migration test before this procedure can be reused.
4. If the old version cannot read the scenario, preserve the original file and stop. Try the known compatible release or import a validated copy in a separate browser context. Never overwrite the only original to test recovery.
5. Tell testers which version is active, what can resume and whether any unsaved input must be re-entered. No uptime or restore-time guarantee is implied by a local trial.

## Diagnose and report an incident

- One browser cannot save: leave the tab open; export the scenario before closing. On unreadable saves, download the original before importing or resetting. Settings import/reset is explicit and confirmed.
- A screen stops rendering: the recovery screen offers the original saved bytes, refresh and privacy-safe diagnostics. It does not automatically delete, reset or upload the scenario.
- Use “Zgłoś problem” in the footer, workspace navigation or settings. Send the owner the reproduction steps, expected behavior, browser and (optionally) doroboty-diagnostyka.json via the existing tester contact channel. Do not send CVs or full scenario exports as ordinary bug reports.
- Diagnostics store at most 20 allowlisted event codes and ISO timestamps in a separate localStorage key, with an in-memory fallback when storage is denied. They omit raw messages, stacks, names, CVs, query strings and page URLs. Download and clear are explicit. No network telemetry or alerts are configured.
- The owner inspects the supplied codes and reproduces the problem on synthetic data. If a repeatable application regression is found, pause testing and use the verified previous artifact. Browser console output is inspected locally; never paste arbitrary console dumps with user content into reports.

## Capacity and costs in this exercise

There is no backend, shared database, paid API, telemetry delivery or per-application model call. Every tester has an independent browser-local scenario. Ten isolated local browser contexts check basic usability under the intended first-round scale; this is not a benchmark of future hosting capacity. Static bundle size and local response checks are recorded in the audit. Before an external release, establish the provider's bandwidth/request limits, budget, notification thresholds and owner access. They remain unverified while hosting is deferred.
