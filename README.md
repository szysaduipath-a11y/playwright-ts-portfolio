# Playwright TypeScript E2E Portfolio

End-to-end test automation framework for [SauceDemo](https://www.saucedemo.com/) built with **Playwright** and **TypeScript**, following the **Page Object Model (POM)** design pattern.

[![Playwright Tests](https://github.com/szysaduipath-a11y/playwright-ts-portfolio/actions/workflows/playwright.yml/badge.svg)](https://github.com/szysaduipath-a11y/playwright-ts-portfolio/actions/workflows/playwright.yml)

## Tech Stack & Key Features

* **Playwright** + **TypeScript**
* **Page Object Model (POM)** for maintainable and reusable test architecture
* **Cross-browser testing** on Chromium, Firefox, and WebKit
* **CI/CD integration** via GitHub Actions (automated test runs on every push and Pull Request)
* **HTML Test Reports** with trace viewer support on retries

## Test Coverage

* **Login (`tests/login.spec.ts`)**
  * Successful login with valid credentials
  * Error handling for a locked-out user
  * Error handling for invalid password
* **Cart (`tests/cart.spec.ts`)**
  * Adding a product to the cart and verifying it on the cart page
  * Adding and removing a product from the cart
* **Checkout (`tests/checkout.spec.ts`)**
  * End-to-end purchase flow (happy path)
  * Form validation error when required fields are empty

## Project Structure

```text
playwright-ts-portfolio/
├── .github/workflows/    # GitHub Actions CI configuration
├── pages/                # Page Object Model classes
│   ├── LoginPage.ts
│   ├── InventoryPage.ts
│   ├── CartPage.ts
│   └── CheckoutPage.ts
├── tests/                # E2E test specifications
│   ├── login.spec.ts
│   ├── cart.spec.ts
│   └── checkout.spec.ts
└── playwright.config.ts  # Playwright configuration (baseURL, browsers, reporters)
```

## Getting Started

### Prerequisites
* Node.js (v18 or higher)

### Installation
```bash
git clone https://github.com/szysaduipath-a11y/playwright-ts-portfolio.git
cd playwright-ts-portfolio
npm install
npx playwright install
```

# Run all tests headless across all browsers
npx playwright test

# Run tests on specific browsers (e.g. Chromium & Firefox)
npx playwright test --project=chromium --project=firefox

# Open the last HTML test report
npx playwright show-report