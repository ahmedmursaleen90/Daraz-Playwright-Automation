# Daraz.pk Playwright Automation

End-to-end UI automation project for [Daraz.pk](https://www.daraz.pk/) using **Playwright**, **Node.js**, and the **Page Object Model (POM)**.

## Project objectives

- Open and validate the Daraz.pk homepage.
- Search for `electronics`.
- Apply an available brand filter.
- Apply a price range of PKR 500–5,000.
- Count and validate displayed product cards.
- Open a product details page.
- Check whether a `Free Shipping` label is displayed.
- Keep page selectors and actions organized using POM.

## Technology stack

- Node.js
- JavaScript
- Playwright Test
- Chromium
- Page Object Model

## Project structure

```text
daraz-playwright-automation/
├── pages/
│   ├── HomePage.js
│   ├── SearchResultsPage.js
│   └── ProductPage.js
├── tests/
│   └── daraz.spec.js
├── .gitignore
├── package.json
├── playwright.config.js
└── README.md
```

## Prerequisites

1. Install the current LTS version of Node.js from https://nodejs.org/
2. Install Git from https://git-scm.com/ (for GitHub submission).
3. Confirm Node.js and npm are available:

```bash
node --version
npm --version
```

## Installation

Open a terminal inside the project folder and run:

```bash
npm install
npx playwright install
```

If you only need Chromium:

```bash
npx playwright install chromium
```

## Run tests

Run the test in headless mode:

```bash
npm test
```

Run with a visible browser:

```bash
npm run test:headed
```

Open Playwright's interactive test UI:

```bash
npm run test:ui
```

Debug a test:

```bash
npm run test:debug
```

Open the HTML report after a run:

```bash
npm run report
```

## Test workflow

| Step | Test activity | Expected validation |
|---|---|---|
| 1 | Launch Daraz.pk | Homepage loads and title contains Daraz |
| 2 | Search for electronics | Search results page is displayed |
| 3 | Apply brand filter | An available brand option is selected |
| 4 | Apply price filter | Minimum 500 and maximum 5000 are entered |
| 5 | Count product cards | Product count is greater than zero |
| 6 | Open a product | Product details page loads |
| 7 | Check shipping | Free Shipping label is checked and availability is logged |

## Page Object Model

- `HomePage.js`: homepage navigation and product search.
- `SearchResultsPage.js`: search result validation, filters, product count, and opening a product.
- `ProductPage.js`: product detail validation and Free Shipping check.
- `daraz.spec.js`: end-to-end test scenario.

## Notes and troubleshooting

- Daraz is a live e-commerce website. Its layout, CSS classes, product inventory, and filter controls can change. If a locator fails, inspect the current page with Playwright Inspector or codegen and update the relevant page object.
- The brand filter method attempts to choose the first available selectable filter option. If Daraz's current page structure does not expose a recognizable brand option, update the selector to target the Brand section specifically.
- Free Shipping is product- and location-dependent. The test checks the label and reports whether it is visible; it does not assume every product has free shipping.
- Search results can vary by date, location, account state, and delivery settings.
- CAPTCHA, bot protection, login prompts, or network issues may interrupt automated access. Do not attempt to bypass access controls; retry manually or use an approved test environment.
- Screenshots, videos, traces, and the HTML report are generated when applicable. They are saved in `test-results/` and `playwright-report/`.

## Submission checklist

- [ ] `npm install` completes successfully.
- [ ] `npx playwright install` completes successfully.
- [ ] `npm test` executes the test.
- [ ] Page Object Model files are included.
- [ ] Playwright configuration is included.
- [ ] README explains setup and execution.
- [ ] Push the complete project folder to a GitHub repository.

## GitHub upload

Create a new repository on GitHub, then run these commands from the project directory:

```bash
git init
git add .
git commit -m "Add Daraz Playwright automation project"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

Replace the remote URL with your own GitHub repository URL.
