# QA E2E Cypress BDD Testing

[![Cypress BDD](https://img.shields.io/github/actions/workflow/status/jai-qa/qa-e2e-cypress/cypress-tests.yml?branch=main&style=flat-square&label=Cypress%20BDD)](https://github.com/jai-qa/qa-e2e-cypress/actions/workflows/cypress-tests.yml)

Cypress 13 BDD test suite for [Saucedemo](https://www.saucedemo.com) using the Gherkin/Cucumber format via `@badeball/cypress-cucumber-preprocessor` and `esbuild`.

---

## Why BDD?

Gherkin-formatted feature files bridge the gap between business requirements and automated tests. Written in plain English, scenarios can be read and reviewed by product owners, testers, and developers alike — aligning the whole team on exactly what behaviour is being verified before a line of test code is written. This framework pairs Gherkin `.feature` files with Cypress 13, compiling them to executable suites at runtime via `esbuild` and wiring Gherkin steps directly to Cypress commands.

---

## Sample Feature File

```gherkin
Feature: User Login

  Background:
    Given I navigate to the login page

  Scenario: Successful login with valid credentials
    When I login with username "standard_user" and password "secret_sauce"
    Then I should be on the inventory page

  Scenario Outline: Sort products by <sort option>
    When I sort the product list by "<sort value>"
    Then the first product name should be "<first product>"

    Examples:
      | sort option   | sort value | first product       |
      | Name A to Z   | az         | Sauce Labs Backpack |
      | Name Z to A   | za         | Test.allTheThings() T-Shirt (Red) |
```

---

## Run

```bash
# Install dependencies
npm install

# Run all features headless (default browser: Electron)
npm test

# Run in headed interactive mode
npm run test:headed

# Run headless in Chrome
npm run test:chrome

# Run a single feature file
npx cypress run --spec "cypress/e2e/features/login.feature"
```

---

## Test Coverage

| Feature File | Scenarios | Count |
|---|---|---|
| login.feature | Valid login, wrong password, locked user, empty username, empty password, both empty, dismissable error, inventory header | 8 |
| shopping.feature | Add single item, add multiple items, remove item, badge count, cart persists | 5 |
| checkout.feature | Complete purchase, missing first name, missing last name, missing zip, cancel to cart | 5 |
| sorting.feature | Sort A–Z, Z–A, price low→high, price high→low (Scenario Outline × 4) | 4 |
| **Total** | | **22** |

---

## Folder Structure

```
05-qa-cypress-bdd/
├── cypress/
│   ├── e2e/
│   │   ├── features/
│   │   │   ├── login.feature        # 8 login scenarios
│   │   │   ├── shopping.feature     # 5 cart scenarios
│   │   │   ├── checkout.feature     # 5 checkout scenarios
│   │   │   └── sorting.feature      # 4 sort scenarios (Scenario Outline)
│   │   └── step-definitions/
│   │       ├── login.steps.js       # Step defs for login.feature
│   │       ├── shopping.steps.js    # Step defs for shopping.feature (shared steps)
│   │       ├── checkout.steps.js    # Step defs for checkout.feature
│   │       └── sorting.steps.js     # Step defs for sorting.feature
│   ├── fixtures/
│   │   ├── users.json               # Valid, locked, invalid user credentials
│   │   └── products.json            # 3 products with name and price
│   └── support/
│       ├── commands.js              # cy.login(), cy.addToCart(), cy.completeCheckout()
│       └── e2e.js                   # Imports commands
├── .github/
│   └── workflows/
│       └── cypress-tests.yml        # CI — screenshots uploaded on failure
├── cypress.config.js                # baseURL, specPattern, esbuild preprocessor setup
├── package.json
└── README.md
```
