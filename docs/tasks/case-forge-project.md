# Case Forge: preparing interview questions from a submitted project

The recruiter should be able to describe the applicant's own work, cite the submitted material and identify a question about missing information. The first example is Marek Nowak's application for AI Product Manager at BrightLabs.

## Acceptance criteria

- The employer can reach the project from the company candidate list, beside the original answer and CV. Both versions use the same job, answer and submitted CV.
- The project distinguishes the candidate's account of the research, implementation and 25% result from questions about ownership and measurement. Each statement can be traced to its source.
- A comparison link opens the original materials alone. Direct entry through the persona picker preserves the target application and comparison condition.
- The existing note survives tab changes. Keyboard and mobile users can inspect and close sources. Candidate views and unrelated or modified snapshots must never acquire Marek's example analysis.

## Running the comparison locally

Select Karolina Wiśniewska at sign-in if prompted. Both links start on the submitted answer for the same application.

- [Original application](http://127.0.0.1:3001/#/app/kandydaci/application-example?widok=zgloszenie) shows the answer and CV.
- [Application with the project card](http://127.0.0.1:3001/#/app/kandydaci/application-example) adds the **Projekt** tab beside those materials.

## Verification

The build, type, lint, formatting, design-system and packet checks passed, as did 27 unit tests. All 35 browser tests passed with the installed Chrome using `PLAYWRIGHT_USE_CHROME=1 npm run test:e2e -- --workers=1`. The project scenario covers both source texts, keyboard interaction, note retention, role visibility and layouts at 1280, 390 and 320 pixels. These checks cover app behavior. Whether recruiters can identify the candidate's contribution and write a more specific interview question is the subject of the participant test.
