Feature: Checkout Process

  Background:
    Given I am logged in as a standard user
    And I have "Sauce Labs Backpack" in my cart
    And I am on the cart page

  Scenario: Complete full purchase successfully
    When I proceed to checkout
    And I fill in first name "John" last name "Doe" and zip "12345"
    And I continue to order overview
    And I finish the order
    Then I should see the order confirmation "Thank you for your order"

  Scenario: Checkout fails with missing first name
    When I proceed to checkout
    And I fill in first name "" last name "Doe" and zip "12345"
    And I continue to order overview
    Then I should see the checkout error "First Name is required"

  Scenario: Checkout fails with missing last name
    When I proceed to checkout
    And I fill in first name "John" last name "" and zip "12345"
    And I continue to order overview
    Then I should see the checkout error "Last Name is required"

  Scenario: Checkout fails with missing zip code
    When I proceed to checkout
    And I fill in first name "John" last name "Doe" and zip ""
    And I continue to order overview
    Then I should see the checkout error "Postal Code is required"

  Scenario: Cancel checkout returns to cart
    When I proceed to checkout
    And I cancel the checkout
    Then I should be back on the cart page
