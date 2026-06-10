import { When, Then } from '@badeball/cypress-cucumber-preprocessor';

When('I sort the product list by {string}', (sortValue) => {
    cy.get('.product_sort_container').select(sortValue);
});

Then('the first product name should be {string}', (productName) => {
    cy.get('.inventory_item_name').first().should('have.text', productName);
});

Then('the first product price should be {string}', (price) => {
    cy.get('.inventory_item_price').first().should('have.text', price);
});
