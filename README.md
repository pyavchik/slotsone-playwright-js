# SlotsOne Playwright Test Suite (JavaScript)

End-to-end test suite for the [SlotsOne](https://pyavchik.space) casino platform, built with [Playwright](https://playwright.dev).

## Prerequisites

- Node.js 20+
- npm

## Setup

```bash
npm ci
npx playwright install chromium --with-deps
cp .env.example .env   # edit with your values
```

## Running Tests

| Command | Description |
|---|---|
| `npm test` | Run all tests |
| `npm run test:smoke` | Run smoke tests (`@smoke` tag) |
| `npm run test:public` | Run public site tests only |
| `npm run test:admin` | Run admin panel tests only |
| `npm run test:headed` | Run all tests in headed browser |
| `npm run test:ui` | Open Playwright UI mode |
| `npm run report` | Open HTML report |
| `npm run lint` | Run ESLint |

### Running specific tests

```bash
# Single file
npx playwright test tests/lobby/lobby.spec.js

# By grep pattern
npx playwright test -g "login form renders"

# Specific project
npx playwright test --project="Public Site"
```

## Environment Variables

| Variable | Required | Default | Description |
|---|---|---|---|
| `BASE_URL` | No | `https://pyavchik.space` | Application URL |
| `ADMIN_EMAIL` | No | — | Admin login email |
| `ADMIN_PASSWORD` | No | — | Admin login password |

When `ADMIN_EMAIL` / `ADMIN_PASSWORD` are absent, admin projects are automatically skipped.

## Project Structure

```
├── playwright.config.js        # Playwright config (4 projects)
├── fixtures/
│   ├── helpers.js              # Route-interception mock helpers
│   └── mock-data.js            # API response factory functions
├── pages/                      # Page Object Models
│   ├── auth.page.js
│   ├── cv-landing.page.js
│   ├── game.page.js
│   ├── lobby.page.js
│   ├── history.page.js
│   ├── round-detail.page.js
│   ├── roulette.page.js
│   ├── american-roulette.page.js
│   └── admin/                  # 11 admin page objects
├── tests/                      # Test specs by feature area
│   ├── base.fixture.js         # Custom fixture with Allure metadata
│   ├── admin/                  # Admin panel tests (13 files)
│   ├── auth/                   # Authentication tests
│   ├── cv-landing/             # Landing page tests
│   ├── lobby/                  # Game lobby tests
│   ├── slots-game/             # Slot machine tests
│   ├── roulette/               # Roulette game tests
│   └── history/                # Game history tests
├── Jenkinsfile                 # Jenkins CI pipeline
└── .github/workflows/          # GitHub Actions CI + Allure deploy
```

## Test Projects

| Project | Description | Auth Required |
|---|---|---|
| Public Site | Landing, auth, lobby, games, history | No |
| Admin Setup | Saves admin `storageState` | Yes |
| Admin Login | Admin login/logout flows | Yes |
| Admin Panel | All admin pages (authenticated) | Yes |

## Selector Strategy

Preferred selector priority (most to least stable):

1. `data-testid` attributes
2. `getByRole` with accessible name
3. `getByLabel` / `getByPlaceholder`
4. `getByText` for visible content
5. CSS class selectors (last resort)

## CI/CD

- **GitHub Actions**: Runs tests on push to `main` and on pull requests. Allure report deployed to GitHub Pages on `main` pushes.
- **Jenkins**: 3-stage pipeline (Clean → Install → Run Tests) with Allure + Playwright HTML report archiving.
