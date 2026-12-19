# saucedemo-e2e

End-to-end tests for the [Sauce Demo](https://www.saucedemo.com) shop, plus a few API tests for a booking service.

## What it tests

- **Login:** valid login, wrong password, locked-out user, empty username.
- **Products:** a logged-in user sees 6 products.
- **Cart:** adding a product updates the badge and the cart; logging out from the header.
- **Checkout:** buying a product from start to the "Thank you for your order!" page.
- **Booking API:** create a booking and read it back; a missing booking returns 404.

## Tech stack

- [Playwright Test](https://playwright.dev) with JavaScript
- Page Object Model (locators and actions live in `pages/`, not in tests)
- `dotenv` for settings, `@faker-js/faker` for test data
- ESLint with the Playwright plugin
- GitHub Actions for CI

## Folder structure

| Folder | What is in it |
|---|---|
| `tests/` | The test files, grouped by feature (`login`, `cart`, `checkout`, `Inventory`, `api`), plus `auth.setup.js`. |
| `pages/` | Page objects: one class per page, with its locators and actions. |
| `components/` | Parts shared by many pages, like the header. |
| `fixtures/` | Custom `test` that gives tests ready-made page objects and API helpers. |
| `api/` | Helper class for calling the booking API. |
| `data/` | Functions that build random test data. |
| `config/` | Reads and checks the environment variables. |
| `.github/workflows/` | The CI pipeline. |

## Set up `.env`

1. Install packages and the browser:
   ```
   npm ci
   npx playwright install chromium
   ```
2. Copy `.env.example` to `.env` and fill in every value:
   ```
   BASE_URL=            # shop address, e.g. https://www.saucedemo.com
   STANDARD_USER=       # login name for the shop
   STANDARD_PASSWORD=   # password for that user
   LOCKED_USER=         # the locked-out user's name
   API_URL=             # booking API address
   API_USER=            # booking API user
   API_PASSWORD=        # booking API password
   ```
   `.env.example` currently lists only the first four. Add the three `API_` lines yourself.

If any value is missing, the tests stop right away and tell you which one. `.env` is ignored by git, so your passwords stay on your machine.

## Run the tests

| Command | What it does |
|---|---|
| `npm test` | Runs all tests (setup, browser tests, API tests). |
| `npm run test:ui` | Opens Playwright's UI mode to pick, watch and debug tests. |
| `npm run test:api` | Runs only the API tests. |
| `npm run report` | Opens the last HTML report. |
| `npm run lint` | Checks the code style. |

Browser tests log in once in `tests/auth.setup.js` and reuse that session (saved in `.auth/`), so each test starts already logged in.

## How CI works

The workflow in `.github/workflows/playwright.yml` runs on every push and pull request to `main`, and can also be started by hand. It:

1. Installs Node 22 and the packages (`npm ci`).
2. Runs the linter.
3. Installs Chromium.
4. Runs all tests (2 retries, one at a time).
5. Uploads the HTML report as an artifact called `playwright-report`, kept for 14 days.

## GitHub variables and secrets

Set these in the repo under **Settings → Secrets and variables → Actions**.

| Name | Type |
|---|---|
| `BASE_URL` | Variable |
| `STANDARD_USER` | Variable |
| `API_URL` | Variable |
| `API_USER` | Variable |
| `STANDARD_PASSWORD` | Secret |
| `API_PASSWORD` | Secret |

**Known gap:** the code also needs `LOCKED_USER`, but the workflow does not pass it yet. Until `LOCKED_USER: ${{ vars.LOCKED_USER }}` is added to the workflow's `env:` block (and the variable is created), CI will stop with "Missing in .env: LOCKED_USER".
