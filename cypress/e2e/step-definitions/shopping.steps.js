import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';

Given('I am logged in as a standard user', () => {
    cy.fixture('users').then((users) => {
        cy.login(users.validUser.username, users.validUser.password);
    });
});

Given('I have {string} in my cart', (productName) => {
    cy.addToCart(productName);
});

When('I add {string} to the cart', (productName) => {
    cy.addToCart(productName);
});

When('I navigate to the cart page', () => {
    cy.get('.shopping_cart_link').click();
});

When('I remove {string} from the cart', (productName) => {
    cy.contains('.cart_item .inventory_item_name', productName)
        .closest('.cart_item')
        .find('[data-test^="remove"]')
        .click();
});

When('I continue shopping', () => {
    cy.get('[data-test="continue-shopping"]').click();
});

Then('the cart badge should show {string}', (count) => {
    cy.get('.shopping_cart_badge').should('have.text', count);
});

Then('the cart should be empty', () => {
    cy.get('.cart_item').should('not.exist');
});
