import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';

Given('I am on the cart page', () => {
    cy.get('.shopping_cart_link').click();
});

When('I proceed to checkout', () => {
    cy.get('[data-test="checkout"]').click();
});

When('I fill in first name {string} last name {string} and zip {string}', (firstName, lastName, zip) => {
    if (firstName) cy.get('[data-test="firstName"]').type(firstName);
    if (lastName)  cy.get('[data-test="lastName"]').type(lastName);
    if (zip)       cy.get('[data-test="postalCode"]').type(zip);
});

When('I continue to order overview', () => {
    cy.get('[data-test="continue"]').click();
});

When('I finish the order', () => {
    cy.get('[data-test="finish"]').click();
});

Then('I should see the order confirmation {string}', (message) => {
    cy.get('.complete-header').should('contain', message);
});

Then('I should see the checkout error {string}', (error) => {
    cy.get('[data-test="error"]').should('contain', error);
});

When('I cancel the checkout', () => {
    cy.get('[data-test="cancel"]').click();
});

Then('I should be back on the cart page', () => {
    cy.url().should('include', '/cart.html');
});
