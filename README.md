# Playwright UI Automation Framework

End-to-end UI test automation suite for the [OrangeHRM demo application](https://opensource-demo.orangehrmlive.com/), built with **Playwright + TypeScript** using the **Page Object Model (POM)** design pattern.

![Playwright Tests](https://github.com/bhavanaj-user/playwright-ui-automation-framework/actions/workflows/playwright.yml/badge.svg)

---

## Overview

This project automates key user flows in OrangeHRM's PIM (Personnel Information Management) and Authentication modules, covering both **positive** and **negative** test scenarios with **data-driven** test design.

## Test Coverage

| Area | Scenarios |
|---|---|
| **Login** | Valid login, invalid username/password, blank field validation, data-driven login (7 cases via JSON) |
| **Employee Management** | Add employee, search employee, full workflow (add → search → verify → delete → verify deletion) |

## Tech Stack

- **[Playwright](https://playwright.dev/)** (TypeScript) — browser automation and test runner
- **Page Object Model** — maintainable, reusable page interaction layer
- **Data-driven testing** — JSON fixtures (`test-data/`) drive test scenarios instead of hardcoded values
- **GitHub Actions** — CI pipeline runs the full suite on every push/PR
- **dotenv** — environment-based configuration, no hardcoded credentials in test code

## Project Structure
├── .github/workflows/
│   └── playwright.yml          # CI pipeline
├── pages/                      # Page Object classes
│   ├── LoginPage.ts
│   ├── DashboardPage.ts
│   ├── PIMPage.ts
│   └── AddEmployeePage.ts
├── tests/                      # Test specs
│   ├── login.spec.ts
│   ├── loginNegative.spec.ts
│   ├── loginDataDriven.spec.ts
│   ├── addEmployee.spec.ts
│   ├── searchEmployee.spec.ts
│   └── employeeWorkflow.spec.ts
├── test-data/                  # JSON test fixtures
│   ├── loginData.json
│   └── employeeData.json
├── .env.example                # Sample env config
├── playwright.config.ts
└── tsconfig.json
## Getting Started

### Prerequisites
- Node.js (LTS)
- npm

### Setup

```bash
git clone https://github.com/bhavanaj-user/playwright-ui-automation-framework.git
cd playwright-ui-automation-framework
npm install
npx playwright install --with-deps
```

### Configure environment

```bash
cp .env.example .env
```
> Note: `.env.example` already contains OrangeHRM's public demo credentials (`Admin` / `admin123`), the same ones published on the site's own login page — no real secrets involved.

### Run tests

```bash
npx playwright test
```

Run a specific spec:
```bash
npx playwright test tests/employeeWorkflow.spec.ts
```

Run in headed mode (see the browser):
```bash
npx playwright test --headed
```

### View the HTML report

```bash
npx playwright show-report
```
### Sample Test Report

![Playwright HTML report showing all tests passing](docs/test-report.png)

## Continuous Integration

Every push and pull request to `main` triggers the GitHub Actions workflow, which:
1. Installs dependencies and Playwright browsers
2. Runs the full test suite
3. Uploads the HTML report as a build artifact (available under the Actions run for 30 days)

Credentials are injected via GitHub repository secrets (`OHRM_USERNAME`, `OHRM_PASSWORD`) — never hardcoded in CI config.

## Design Notes

- **Page Object Model** keeps locators and page interactions isolated from test logic, so UI changes only require updates in one place.
- **Data-driven tests** (`loginDataDriven.spec.ts`, and JSON-backed `addEmployee`/`employeeWorkflow` specs) allow adding new test cases by editing JSON, not code.
- **Unique test data generation** (timestamp-suffixed names) in `employeeWorkflow.spec.ts` avoids collisions between test runs, since the target app persists data between runs.
- **Full lifecycle testing**: `employeeWorkflow.spec.ts` doesn't just add data — it verifies creation, then cleans up after itself by deleting the record and asserting removal, leaving no test pollution behind.

## Future Enhancements

- [ ] API-level testing using Playwright's built-in `request` context
- [ ] Cross-browser execution (Firefox, WebKit) in CI matrix
- [ ] Visual regression checks for key pages
- [ ] Allure or custom HTML report publishing via GitHub Pages

---

**Author:** [bhavanaj-user](https://github.com/bhavanaj-user)