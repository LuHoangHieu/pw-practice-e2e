# pw-practice-e2e

[![Playwright Tests](https://github.com/LuHoangHieu/pw-practice-e2e/actions/workflows/playwright.yml/badge.svg)](https://github.com/LuHoangHieu/pw-practice-e2e/actions/workflows/playwright.yml)

Automated **Playwright + TypeScript** test suite written in **TypeScript (`strict: true`)** for `pw-practice-app`.

## 1. Tech Stack & Scope

- **Framework / Runner:** Playwright Test
- **Language:** TypeScript (`strict: true`)
- **Primary Reporting:** Playwright HTML Report + Trace Viewer
- **Target Under Test:** `http://localhost:4200` (Smart Table, Modal & Overlays: Dialog & Toastr, Forms: Datepicker)
- **CI/CD:** GitHub Actions (`.github/workflows/playwright.yml`, PR/push + nightly schedule)

## 2. Prerequisites

- **Node.js:** `>= 20 LTS` (recommended: `v22` via `.nvmrc`)
- **Package Manager:** `npm` (uses `npm ci` cleanly with committed `package-lock.json`)
- **Browser Runtime:** Playwright browsers installed via `npx playwright install`

## 3. Quick Start

```bash
git clone https://github.com/LuHoangHieu/pw-practice-e2e.git
cd pw-practice-e2e
npm ci
```

### Target App Setup (`pw-practice-app`)

This suite tests the local Angular app `pw-practice-app` at `http://localhost:4200` (unless `BASE_URL` in `.env` points elsewhere):

```bash
git clone https://github.com/bondar-artem/pw-practice-app.git ../pw-practice-app
cd ../pw-practice-app
npm ci --legacy-peer-deps
npx ng serve
```

Create your local `.env` from `.env.example` (never commit `.env`):

- **macOS / Linux / Git Bash:**
  ```bash
  cp .env.example .env
  ```
- **Windows PowerShell:**
  ```powershell
  Copy-Item .env.example .env
  ```

Install Playwright browsers (or set `PLAYWRIGHT_CHANNEL=chrome` in `.env` to use system Chrome):

```bash
npx playwright install
```

## 4. Project Structure

```text
pw-practice-e2e/
├── .github/workflows/       # CI pipelines
├── .agents/                 # Project context & QA handoff docs
├── tests/                   # Pages, Components, Fixtures, Specs, Data
├── .env.example             # Safe env placeholder variables
├── .gitignore
├── .nvmrc
├── .prettierrc.json
├── AGENTS.md                # AI engineering guardrails for this repo
├── eslint.config.mjs
├── package.json
├── playwright.config.ts
└── tsconfig.json
```

## 5. Running Tests

| Goal                  | Command                |
| :-------------------- | :--------------------- |
| Typecheck             | `npm run typecheck`    |
| Lint                  | `npm run lint`         |
| Formatting check      | `npm run format:check` |
| Auto-format           | `npm run format`       |
| List discovered tests | `npm run test:list`    |
| Run full suite        | `npm test`             |
| Run `@smoke` subset   | `npm run test:smoke`   |
| Run headed mode       | `npm run test:headed`  |
| Interactive UI        | `npm run test:ui`      |

## 6. Reports & Failure Diagnostics

- **Playwright HTML Report & Trace:** `npm run report` / `npx playwright show-trace test-results/<folder>/trace.zip`
- Failure screenshots, videos, and traces live in git-ignored output directories (`playwright-report/`, `test-results/`).

## 7. Engineering Rules & CI/CD

All contributors and AI assistants must follow [AGENTS.md](./AGENTS.md) before opening a PR.
