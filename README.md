# saucedemo-e2e

[![E2E tests](https://github.com/raj1809/saucedemo-e2e/actions/workflows/playwright.yml/badge.svg)](https://github.com/raj1809/saucedemo-e2e/actions/workflows/playwright.yml)

End-to-end tests for the [Sauce Demo](https://www.saucedemo.com) shop, plus API tests for the [Restful Booker](https://restful-booker.herokuapp.com) booking service.

## What it tests

- **Login:** valid login, wrong password, locked-out user, empty username.
- **Products:** a logged-in user sees 6 products; sorting by price works.
- **Cart:** adding and removing products updates the badge and the cart; logging out from the header.
- **Checkout:** a full purchase, correct item total, tax and total, and an error for each missing field.
- **Booking API:** create, read, update and delete; guests are refused; updates with missing data are rejected.
- **Known bugs:** three of the bugs below have a test that will alert us when they are fixed.

## Test strategy

**What I tested first:** the things that cost a business the most if they break.

1. **Money:** the item total, tax and final price at checkout.
2. **Access:** login, and making sure guests cannot change or delete bookings.
3. **Data:** a saved booking comes back exactly as it was sent.

**Browser or API:** I use browser tests for what a customer sees and does. I use API tests for data and access rules, because they are faster and more stable.

**Known bugs:** tests for known bugs are marked as expected failures. If a bug is fixed, its test goes red and tells us to update it.

**What I left out, and why:**

| Not covered         | Reason                                                                    |
| ------------------- | ------------------------------------------------------------------------- |
| Layout and images   | Checked by hand. Screenshot tests need regular upkeep on a changing site. |
| Mobile screen sizes | Next on my list, because many customers shop on their phones.             |
| Speed and load      | These are public practice sites, so load testing them would be unfair.    |
| Accessibility       | Needs its own review with a keyboard and a screen reader.                 |

## Bugs found

Each bug has a full report with steps, expected and actual results, impact and screenshots. A good one to start with is [#6](https://github.com/raj1809/saucedemo-e2e/issues/6).

| Bug                                                                                                                        | Severity | Found with      | Automated |
| -------------------------------------------------------------------------------------------------------------------------- | -------- | --------------- | --------- |
| [#4 Typing a last name overwrites the first name and blocks checkout](https://github.com/raj1809/saucedemo-e2e/issues/4)   | Critical | `problem_user`  | No        |
| [#5 Finish button does nothing, so the order cannot be completed](https://github.com/raj1809/saucedemo-e2e/issues/5)       | Critical | `error_user`    | No        |
| [#6 Products page shows wrong prices that change on every reload](https://github.com/raj1809/saucedemo-e2e/issues/6)       | High     | `visual_user`   | Yes       |
| [#2 Customer can place an order with an empty cart](https://github.com/raj1809/saucedemo-e2e/issues/2)                     | High     | `standard_user` | Yes       |
| [#1 Item total shows 15 decimal places for some product combinations](https://github.com/raj1809/saucedemo-e2e/issues/1)   | Medium   | `standard_user` | Yes       |
| [#3 Creating a booking without a first name returns 500 instead of 400](https://github.com/raj1809/saucedemo-e2e/issues/3) | Medium   | Booking API     | No        |
| [#7 Checkout button is misplaced at the top right of the cart page](https://github.com/raj1809/saucedemo-e2e/issues/7)     | Low      | `visual_user`   | No        |
| [#8 Cart icon is misaligned on all checkout flow pages](https://github.com/raj1809/saucedemo-e2e/issues/8)                 | Low      | `visual_user`   | No        |
| [#9 Wrong product image is shown for Sauce Labs Backpack](https://github.com/raj1809/saucedemo-e2e/issues/9)               | Low      | `visual_user`   | No        |

`problem_user`, `error_user` and `visual_user` are Sauce Demo test accounts with bugs planted on purpose. Bugs #1 and #2 happen with the normal account.

## Tech stack

- [Playwright Test](https://playwright.dev) with JavaScript
- Page Object Model (locators and actions live in `pages/`, not in tests)
- `dotenv` for settings, `@faker-js/faker` for test data
- ESLint with the Playwright plugin, and Prettier for formatting
- GitHub Actions for CI
- AI assistant used for guidance and review, following the rules in `CLAUDE.md`

## Folder structure

| Folder               | What is in it                                                                                               |
| -------------------- | ----------------------------------------------------------------------------------------------------------- |
| `tests/`             | The test files, grouped by feature (`login`, `cart`, `checkout`, `inventory`, `api`), plus `auth.setup.js`. |
| `pages/`             | Page objects: one class per page, with its locators and actions.                                            |
| `components/`        | Parts shared by many pages, like the header.                                                                |
| `fixtures/`          | Custom `test` that gives tests ready-made page objects and API helpers.                                     |
| `api/`               | Helper class for calling the booking API.                                                                   |
| `data/`              | Functions that build random test data.                                                                      |
| `config/`            | Reads and checks the environment variables.                                                                 |
| `.github/workflows/` | The CI pipeline.                                                                                            |

## Quick start

You need Node 22.

```
git clone https://github.com/raj1809/saucedemo-e2e.git
cd saucedemo-e2e
npm ci
npx playwright install chromium firefox webkit
cp .env.example .env
npm test
```

In Windows Command Prompt, use `copy` instead of `cp`.

The logins in `.env.example` are public demo accounts. In a real project, that file would hold no passwords. The CI pipeline already reads its passwords from GitHub Secrets.

If any value is missing, the tests stop right away and tell you which one.

## Run the tests

| Command            | What it does                                               |
| ------------------ | ---------------------------------------------------------- |
| `npm test`         | Runs all tests (setup, browser tests, API tests).          |
| `npm run test:ui`  | Opens Playwright's UI mode to pick, watch and debug tests. |
| `npm run test:api` | Runs only the API tests.                                   |
| `npm run report`   | Opens the last HTML report.                                |
| `npm run lint`     | Checks the code for mistakes.                              |
| `npm run format`   | Formats the code with Prettier.                            |

Most browser tests reuse one login, saved in `.auth/` by `tests/auth.setup.js`, so they start already logged in. The login tests and the `visual_user` test start logged out.

## How CI works

The workflow in `.github/workflows/playwright.yml` runs on every push and pull request to `main`, and can also be started by hand. It:

1. Installs Node 22 and the packages (`npm ci`).
2. Runs the linter.
3. Installs Chromium, Firefox and WebKit.
4. Runs all tests in the three browsers (2 retries, one at a time).
5. Uploads the HTML report as an artifact called `playwright-report`, kept for 14 days.

## GitHub variables and secrets

Set these in the repo under **Settings → Secrets and variables → Actions**.

| Name                | Type     |
| ------------------- | -------- |
| `BASE_URL`          | Variable |
| `STANDARD_USER`     | Variable |
| `LOCKED_USER`       | Variable |
| `VISUAL_USER`       | Variable |
| `API_URL`           | Variable |
| `API_USER`          | Variable |
| `STANDARD_PASSWORD` | Secret   |
| `API_PASSWORD`      | Secret   |

If one of these is missing, CI stops right away with "Missing in .env: NAME".
