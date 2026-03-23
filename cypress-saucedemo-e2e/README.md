# Cypress SauceDemo E2E Tests

[![Cypress Tests](https://github.com/your-username/cypress-saucedemo-e2e/actions/workflows/cypress.yml/badge.svg)](https://github.com/your-username/cypress-saucedemo-e2e/actions)

A complete end-to-end testing portfolio project built with **Cypress** and **JavaScript**, testing the standard e-commerce flows on [SauceDemo](https://www.saucedemo.com/).

## 📌 Project Overview
The goal of this repository is to demonstrate how to structure a robust automation framework using best practices. 

**Key Features:**
- **Page Object Model (POM):** UI operations and locators are abstracted into distinct `pageObjects` to keep test files clean and maintainable.
- **Custom Commands:** Reusable functions (e.g., `cy.login()`) are implemented in `commands.js`.
- **Fixtures:** Application test data (users, passwords) is abstracted into `users.json`.
- **CI/CD Integration:** Automatically runs tests on every push/pull request using GitHub Actions.

## 🗂️ Test Scenarios Covered
1. **Authentication:**
   - 🟢 Positive Login (Valid user)
   - 🔴 Negative Login (Locked out user)
2. **Inventory:**
   - 🟢 Verify sorting by price (Low to High)
   - 🟢 Add multiple items to the cart and verify cart badge
   - 🟢 Remove items from the cart and verify badge updates
3. **Checkout Flow:**
   - 🟢 Validate items persist in the cart
   - 🔴 Negative Checkout (Catch missing mandatory fields)
   - 🟢 End-to-End Successful checkout (Login ➔ Cart ➔ Checkout ➔ Success Page)

## 🛠️ Setup & Installation

**Prerequisite:** Ensure you have [Node.js](https://nodejs.org/) installed.

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/cypress-saucedemo-e2e.git
   cd cypress-saucedemo-e2e
   ```
2. **Install dependencies:**
   ```bash
   npm install
   ```

## 🚀 How to Run the Tests

**Run tests in Headless Mode (CLI):**
```bash
npx cypress run
```

**Run tests via Cypress Test Runner (UI):**
```bash
npx cypress open
```
*Select "E2E Testing" and choose your preferred browser.*
