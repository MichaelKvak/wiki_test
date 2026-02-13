# Wikipedia Interface Language Switch - Automated Test

Playwright + TypeScript automated test that verifies an authenticated Wikipedia user can change the interface language via Preferences.

---

## Test Case

| Field | Details |
|---|---|
| **ID** | TC-001 |
| **Title** | Successful interface language switch by an authenticated user |
| **Priority** | High |
| **Type** | Functional / E2E |

### Preconditions
- User has a valid Wikipedia account.
- User is logged in to Wikipedia.
- Interface language is set to the default (English — `en`).

### Steps

| # | Action | Expected Result |
|---|--------|-----------------|
| 1 | Navigate to Preferences page (`Special:Preferences`) | The Preferences page opens; "User profile" tab is active |
| 2 | In the "User profile" tab, find the "Internationalisation" section | The language dropdown is visible and shows the current language (`en`) |
| 3 | Select a different language from the dropdown (e.g. `uk` — Ukrainian) | The dropdown value changes to the selected language |
| 4 | Click the "Save" button | A success notification is displayed; preferences are saved |
| 5 | Reload the Preferences page | The language dropdown shows the newly selected language (`uk`) |
| 6 | Check the sidebar navigation elements | Interface elements (e.g. "Main page" link) are displayed in the selected language |

### Postconditions (afterEach hook)

After each test, the `afterEach` hook automatically restores the interface language to the default (`en`):

1. Navigate to Preferences page
2. Select the default language (`en`) in the Internationalisation dropdown
3. Save preferences

This ensures a clean state for the next test run and prevents failures caused by the language remaining changed from a previous run.

---

## Project Structure

```
.
├── src/
│   ├── pages/
│   │   ├── LoginPage.ts          # Login page object
│   │   └── PreferencesPage.ts    # Preferences page object
│   ├── fixtures/
│   │   └── auth.fixture.ts       # Playwright fixtures
│   └── tests/
│       └── change-language.spec.ts  # Test specification
├── playwright.config.ts          # Playwright configuration
├── Dockerfile                    # Docker image definition
├── docker-compose.yml            # Docker Compose config
├── .env.example                  # Environment variables template
└── README.md
```

---

## Setup

### Prerequisites
- Node.js >= 18
- Docker & Docker Compose (for containerized runs)
- A Wikipedia account

### 1. Install dependencies

```bash
npm install
npx playwright install chromium
```

### 2. Configure environment variables

Copy `.env.example` to `.env` and fill in your credentials:

```bash
cp .env.example .env
```

Edit `.env`:
```
WIKI_USERNAME=your_wikipedia_username
WIKI_PASSWORD=your_wikipedia_password
TARGET_LANGUAGE=uk
DEFAULT_LANGUAGE=en
```

---

## Running the Test

### Locally

```bash
# Run test (headless)
npm test

# Run test with browser visible
npm run test:headed

# Open HTML report after test run
npm run report
```

### In Docker

```bash
# Build and run
npm run docker:test
# or directly:
docker compose up --build

# The HTML report will be available locally at:
# ./playwright-report/index.html
```

After the Docker container finishes, the test report is automatically copied to `./playwright-report/` on the host machine via a Docker volume mount.

---

## Where to Find the Report

| Run method | Report location |
|---|---|
| Local | `./playwright-report/index.html` |
| Docker | `./playwright-report/index.html` (same path, mounted from the container) |

Open the report in a browser:

```bash
npx playwright show-report
```

---

## Environment Variables

| Variable | Description | Default |
|---|---|---|
| `WIKI_USERNAME` | Wikipedia account username | — (required) |
| `WIKI_PASSWORD` | Wikipedia account password | — (required) |
| `TARGET_LANGUAGE` | Language code to switch to | `fr` |
| `DEFAULT_LANGUAGE` | Default interface language | `en` |
