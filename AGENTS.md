# Project QA Automation Guardrails (`pw-practice-e2e`)

Every contributor and AI agent working in this repository MUST follow these rules strictly.

## 1. Stack & Language Lock

- **Stack:** Playwright + TypeScript
- **Language Lock:** Write all specs, page objects, fixtures, and helpers in **TypeScript (`strict: true`)**. Never mix plain `.js` test specs into `.ts` suites _(tooling configs such as `eslint.config.mjs` stay `.mjs`)_.
- **Context Source:** Read `.agents/qa-project-context.md` and any matching `.agents/qa-handoff/*.req.md` before modifying architecture, auth strategy, test cases, or CI workflows.

## 2. Preflight & No Blind Locator Guessing

- **NEVER guess selectors from memory.** Before writing or editing a locator, inspect the live DOM/accessibility tree using Playwright MCP, `npx playwright codegen`, browser DevTools, or user-provided HTML/UI snippets.
- If live UI access is blocked or unavailable, mark unverified locators explicitly as `TODO(verify-dom)` and ask the user before claiming the test works.

## 3. Core SDET Standards

- **Locator Priority:**
  - _Web:_ `getByRole` (with `{ name, exact: true }` when ambiguous) > `getByLabel` > `getByTestId` / `[data-testid]` > stable semantic CSS > XPath (last resort only; zero auto-generated index XPaths).
- **Zero Fixed Sleeps:** Never use `page.waitForTimeout(...)`. Wait on auto-retrying web-first assertions, `waitForResponse`, or explicit element state.
- **No Test Shortcuts:** Never rely on `waitForLoadState('networkidle')`, `{ force: true }` (unless fixing a verified pointer-events edge case with a comment), or `test.only`.
- **POM & Component Architecture:**
  - Locators and reusable user actions stay inside Page/Component objects.
  - Expected business assertions stay inside test specs (`*.spec.ts`). Keep Page assertion methods minimal and avoid hidden assertions that mask test intent.
- **Isolation & Auth Reuse:**
  - Every test must be independent and safe under parallel execution (`fullyParallel` / worker-unique test data).
  - Reuse auth via `storageState` setup project when authentication is added; never repeat full UI login in every spec.
- **Secrets & Clean Git:**
  - Read credentials and URLs exclusively from `process.env` backed by local `.env` (never commit `.env`, `.auth/`, tokens, or generated reports).

## 4. Verification Gate (Mandatory Before Reporting Done)

Run and verify all applicable checks before concluding:

1. `npm run typecheck`
2. `npm run lint`
3. `npm run format:check`
4. `npx playwright test --list`
5. `npx playwright test <spec> --repeat-each=3` for new/edited tests
