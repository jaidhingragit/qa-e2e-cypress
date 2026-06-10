Cypress.Commands.add('login', (username, password) => {
    cy.visit('/');
    cy.get('#user-name').clear();
    if (username) cy.get('#user-name').type(username);
    cy.get('#password').clear();
    if (password) cy.get('#password').type(password);
    cy.get('#login-button').click();
});

Cypress.Commands.add('addToCart', (productName) => {
    cy.contains('.inventory_item_name', productName)
        .closest('.inventory_item')
        .find('button')
        .click();
});

Cypress.Commands.add('completeCheckout', (firstName, lastName, zip) => {
    cy.get('[data-test="checkout"]').click();
    if (firstName) cy.get('[data-test="firstName"]').type(firstName);
    if (lastName)  cy.get('[data-test="lastName"]').type(lastName);
    if (zip)       cy.get('[data-test="postalCode"]').type(zip);
    cy.get('[data-test="continue"]').click();
    cy.get('[data-test="finish"]').click();
});
