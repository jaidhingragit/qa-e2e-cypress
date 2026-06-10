import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';

Given('I navigate to the login page', () => {
    cy.visit('/');
});

When('I login with username {string} and password {string}', (username, password) => {
    cy.get('#user-name').clear();
    if (username) cy.get('#user-name').type(username);
    cy.get('#password').clear();
    if (password) cy.get('#password').type(password);
    cy.get('#login-button').click();
});

Then('I should be on the inventory page', () => {
    cy.url().should('include', '/inventory.html');
});

Then('I should see the login error {string}', (message) => {
    cy.get('[data-test="error"]').should('contain', message);
});

When('I click the error dismiss button', () => {
    cy.get('.error-button').click();
});

Then('the login error should not be visible', () => {
    cy.get('[data-test="error"]').should('not.exist');
});

Then('the page header should contain {string}', (title) => {
    cy.get('.title').should('contain', title);
});
