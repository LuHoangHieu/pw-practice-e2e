# QA Project Context

- **Project Name:** `pw-practice-e2e`
- **Updated At:** `2026-12-15`
- **Maturity Level:** `team-ready`

## Stack & Runtime Lock

- **Automation Stack:** `Playwright + TS`
- **Language Lock:** `TypeScript (strict: true)` _(do not mix `.js` and `.ts` specs)_
- **Node.js Baseline:** `v22 LTS` (`.nvmrc` pinned)
- **Primary Reporter:** `Playwright HTML + Trace Viewer`
- **CI/CD Target:** `GitHub Actions`

## Target Application & Environment

- **Web Base URL:** `http://localhost:4200`
- **Auth Strategy:** `None (public routes currently; Smart Table uses in-memory LocalDataSource)`
- **Browser Matrix:** `Chromium` _(expandable to Firefox/WebKit)_
- **Test Data Strategy:** `Fresh page navigation resets in-memory LocalDataSource; unique per-test data generators`

## Canonical Commands

- **Install:** `npm ci`
- **Typecheck:** `npm run typecheck`
- **Lint:** `npm run lint`
- **Format Check:** `npm run format:check`
- **Run Smoke:** `npm run test:smoke`
- **Run Full Suite:** `npm test`
- **Open Report:** `npm run report`

## Completed Milestones

- `[x]` Milestone 1: Preflight & Stack Discovery
- `[x]` Milestone 2: Initialize & Project Hygiene
- `[x]` Milestone 3: Core Architecture & Auth/Data Strategy
- `[x]` Milestone 4: Runnable Suites, Edge Cases & Anti-Flake Check
- `[x]` Milestone 5: Reporting & CI/CD Pipeline
- `[x]` Milestone 6: Final Audit & Portfolio Readiness
