# Launch Inspector — local preparation repairs

## Scope and acceptance

The user authorized repairs identified by the production-readiness audit, without adding hosting or deploying. The prototype remains a single-browser teaching simulation with synthetic data. Initial testing is up to ten people. The user owns support and recovery through the existing communication channel with testers; no address or service is invented.

- Repair company definition-list semantics and verify all company pages with Axe on desktop/mobile. Preserve existing layout and shared controls; NH-02–NH-05 are outside this accessibility repair.
- Provide discoverable problem-reporting instructions and privacy-safe, bounded local diagnostic records. Catch rendering failures without deleting or automatically resetting a scenario. Do not collect application text, names, CVs, URLs/query strings, stack traces or arbitrary error messages.
- Keep diagnostic export explicit and separate from full scenario export. Offer recovery/download of the original scenario when a rendering failure prevents normal settings access.
- Update vulnerable development dependencies within compatible ranges, without forcing a major upgrade or changing authentication.
- Replace this user's app-bundled Node link with an official persistent Node 24 installation, retaining npm and verifying native Rollup.
- Prepare a static release artifact with an inventory and checksum, a local rollback rehearsal, smoke steps and incident guidance. No publishing account, external service, database or monitoring subscription is added.
- Preserve the immutable design kit and all pre-existing work. Update FEATURES.md for changed runtime behavior and package allowlists for new participant-facing tools/docs.
- Run the full project gate and relevant recovery/privacy/accessibility tests, perform a separate review, refresh the readiness report and retain the prior completed audit. Deployment-specific evidence stays open.

## Design mapping

Use existing C01 Button/link actions, C12 footer context, C17 recovery composition and host prototype-section/prototype-panel/prototype-form/PageTitle recipes. Recovery of an unexpected render error is a host extension (the reference does not define an asynchronous error screen), with an H1, explicit explanation, safe download actions and a reload link; no new visual system or shared token change. Support is reachable from public navigation/footer and workspace settings/navigation. Company facts keep the current layout while dt/dd become valid direct children of grouping divs inside dl; external links sit outside dl. Existing button focus and hover behavior remain.

## Validation and review

Pending implementation and executed evidence. An offline/local audit cannot establish a public URL, hosting limits, HTTPS, hosted logs or delivered remote alerts.

## Implemented package

- Company facts now use valid grouped dt/dd children; the external website link is a sibling of dl. NH-01 has targeted checks on brightlabs, northstar-health and plain-sight. Other company visual/save findings remain explicitly open.
- Root rendering recovery preserves the last persisted scenario, provides a private raw-download action and refresh, and explains the limit of unsaved changes. Help/settings provide explicit download/clear for bounded diagnostic codes and timestamps. Safe global handlers and storage/import failure codes do not capture raw user content.
- Vite 7.3.8, cross-spawn 7.1.2, typescript-eslint 8.76.0 and shadcn 4.24.1 are resolved in the updated lockfile. Compatible audit remediation updated 56 packages, added 5 and removed 9; npm audit reports zero findings. No install scripts or forced major upgrades were used. Native Rollup loads under the persistent official Node 24.24.0 installation.
- The release tool produces an exact static inventory/buildId, rejects existing or in-repository destinations (including canonicalized parent paths), rejects symlink/private tooling assets and checks the output after copying. Participant packaging includes the operator guide and release tool.

## Executed validation

- Full gate with local Chrome: formatting, unchanged 67-file kit, 6 kit tests, lint/types, 31 unit tests, baseline 120 journeys, 1 release-integrity test, static build and 40 browser tests passed. The five added browser scenarios cover three company pages, private diagnostics and rendering-failure recovery.
- Current npm audit: zero findings, including development dependencies. The dependency list only, not source content, was checked against the npm registry.
- Pristine participant package built and verified; it includes the new guide/tool and omits source history/instructor materials.
- Real version-1 scenario export/import, rollback between old/repaired static artifacts at one local origin, help/settings Axe, desktop/mobile captures and ten isolated local sessions are exercised separately. Detailed observations are embedded in the refreshed HTML report; ignored captures are under artifacts/launch-inspector/.
- Pre-repair dist was retained before editing. Its original combined SHA256 is d7ee382aa8cfad60d4aa372b7e7202e6a93a3fe67ae100c19cc1355b257f3755, matching the prior audit's source 30168a3ca9aed8be4d5db8a8d41f0c54db612c0ad4c42ecfb435ce78cd206f49. The newer release manifest hashes the sorted file inventory; these two digest schemes are intentionally distinct.

## Separate review

Reviewed new runtime boundaries, data flow and all scoped diffs after the first green gate. Diagnostics accept only allowlisted codes/ISO timestamps, strip imported extra fields, remain bounded and fall back safely when storage is denied. Their export cannot include the scenario or arbitrary error messages. Recovery downloads persisted bytes privately and never resets storage automatically. Native error objects are not passed to logging hooks. Existing imported scenario validation, role simulation and immutable submitted snapshots remain intact.

Reviewed release copy/verify behavior, canonical destination checks, no-overwrite handling, symlink rejection, file-inventory tampering and participant allowlists. No deployed environment, external contact address, credentials or paid service was introduced. FEATURES.md was updated for actual help/diagnostic/recovery and release-tool behavior. Hosting-specific configuration, limits, HTTPS and delivered alerts remain unverified; local evidence does not close them.

## Additional finding during review

A targeted settings scan found serious contrast failure on the existing destructive reset control (4.38:1, ink on red). The shared destructive Button now keeps the same red background with black text, and uses a lighter red hover with explicit black text. The core accessibility journey now covers help/settings plus the hovered reset and confirmation action. This scoped repair also affects candidate withdrawal, which remains covered by the actual workflow/focus tests. No shared palette or immutable reference file changed.

## Final observations

The final full gate passed again after the contrast repair (31 unit tests, 40 browser scenarios, 1 release-tool test, 6 immutable-kit tests). The additional real-artifact trial switched repaired → previous → repaired at http://127.0.0.1:3110 without changing the saved version-1 scenario (two readable applications). A 27,284-byte export was restored into a separate clean browser context with complete state equality. Help/settings Axe reported no violations; ten independent local sessions saved and reloaded their distinct profiles without page errors. These are local results, not a hosted load test.

The repaired static artifact buildId is eefb69cf38f01befb81097f6573621f1788eb99ee4092948eec38079c4302972 (35 files). A clean participant package was installed and built separately with the committed lockfile and install scripts disabled; it produced the exact same buildId. The initial offline install lacked one cached package; a registry-enabled install resolved it. No build was claimed from the failed offline attempt.

Visual review used the existing source-family typography, contours, actions and recovery anatomy, plus actual 1280/390px viewport captures and 320px overflow checks. Automatic checks do not replace user visual acceptance or a full assistive-technology audit. The existing company visual/save recommendations NH-02–NH-05 remain open.
