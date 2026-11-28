# Allure Report 3

Branch: `feature/allure-3-poc`

This branch uses Allure Report 3.33.0 as the only Allure setup. Playwright writes its
results to `allure3-results`, and the Allure 3 CLI generates a single-file report in
`allure3-report` whose entry file is named `allure3-report.html`.

No test, page object, API, or fixture file was modified for the Allure 3 setup.

## Usage

```powershell
npm install
npm test                 # run all tests -> ./allure3-results
npm run report:allure    # generate ./allure3-report/allure3-report.html
npm run open:allure      # open the report in the default browser
```

Generate and open in one command:

```powershell
npm run report:allure:open
```

Remove generated results and report:

```powershell
npm run clean
```

## Configuration

### Playwright

`playwright.config.ts` registers the custom reporter with the Allure 3 results directory:

```ts
reporter: [
  ['list'],
  ['./src/reporter/allure-reporter.ts', { resultsDir: './allure3-results', suiteTitle: true }],
],
```

`src/config/clear-allure-results.ts` clears `allure3-results` at the start of every run,
so the report only contains the current execution.

### Allure 3

`allurerc.mjs` configures the Awesome report plugin:

```js
export default {
  name: "Demoblaze - Test Report",
  output: "./allure3-report",
  plugins: {
    awesome: {
      options: {
        reportName: "Demoblaze - Test Report",
        singleFile: true,
        reportLanguage: "en",
      },
    },
  },
};
```

`singleFile: true` produces one self-contained HTML report plus two machine-readable
sidecars (`summary.json`, `test-results.json`), instead of a directory of JS chunks and
`data/` files.

## Report entry file

Allure 3 hard-codes the single-file report entry as `index.html`
(`@allurereport/plugin-awesome`), and its static server requires `index.html` when serving
a directory. There is no native option to rename it.

`scripts/finalize-allure3-report.mjs` runs after generation and renames
`allure3-report/index.html` to `allure3-report/allure3-report.html`. It also refuses to
rename a report that references local assets, which protects against accidentally
disabling `singleFile`.

Because the report is self-contained, opening it directly through `file://` works. That
is what `npm run open:allure` does. After the rename, `allure open ./allure3-report`
cannot serve the directory because it looks for `index.html`; use `npm run open:allure`
instead.

## CI

`.github/workflows/playwright.yml` installs the root dependencies with `npm ci`, runs
Playwright, generates the Allure 3 report with `npm run report:allure`, and uploads the
whole `allure3-report/` directory as the `allure-3-report` artifact.

## Verification performed

- `npm test`: **7/7 passed** (API, UI, integration).
- `npm run report:allure`: success; produces `allure3-report.html`, `summary.json`, and
  `test-results.json`, with no `index.html` left behind.
- Allure 3 report verified in a headless browser; step hierarchy was inspected in the
  result JSON:
  - report name `Demoblaze - Test Report`, 7 results, 100% passed;
  - suite tree: `demoblaze-workshop` → `integration` / `ui` / `api`;
  - `INT-01` shows 16 top-level steps (69 including nested steps), for example:
    `Register a New User` → `Prepare Authentication Payload` → `POST url="/signup"` →
    `Read API Response Body`;
  - enriched titles retain arguments, e.g.
    `Fill "..." on locator('#sign-username')` and
    `Expect "toHaveText" ... [expected: "Welcome ..."]`.
- `npx allure --version` → `3.33.0`.
- `npx tsc --noEmit` → exit code 0.
- No ESLint dependency or config exists in this project, so no ESLint run was possible.

## Known limitations

1. **Step arguments are part of step titles, not Allure parameters.** The reporter
   enriches titles with Playwright's arguments; it does not call `parameter()`. As a
   result, result JSON contains `"parameters": []` for steps and the UI has no separate
   parameter table.
2. **Passwords appear in UI step titles.** For example,
   `Fill "Test@111" on locator('#sign-password')`. Mask sensitive values in the reporter
   before sharing reports.
3. **Screenshots/videos are only captured on failure.** All tests passed in the verified
   run, so only the `stdout` text attachment was exercised.
4. **The report entry rename is post-generation.** It depends on `singleFile`; the
   finalize script validates that before renaming.
5. **The report embeds metadata** such as branch, commit, hostname, thread, and
   timestamps. Treat generated reports as internal artifacts.
6. **`allure open` cannot serve the renamed directory.** Use `npm run open:allure`.

## Relevant files

- `playwright.config.ts` — test projects and Allure 3 results directory.
- `src/reporter/allure-reporter.ts` — custom reporter with enriched step titles.
- `src/config/clear-allure-results.ts` — clears `allure3-results` before a run.
- `allurerc.mjs` — Allure 3 single-file report configuration.
- `scripts/finalize-allure3-report.mjs` — renames the report entry.
- `scripts/open-allure3-report.mjs` — opens the report through `file://`.
- `.github/workflows/playwright.yml` — CI generation and artifact upload.
