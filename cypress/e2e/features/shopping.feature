Feature: Shopping Cart

  Background:
    Given I am logged in as a standard user

  Scenario: Add single item to cart
    When I add "Sauce Labs Backpack" to the cart
    Then the cart badge should show "1"

  Scenario: Add multiple items to cart
    When I add "Sauce Labs Backpack" to the cart
    And I add "Sauce Labs Bike Light" to the cart
    And I add "Sauce Labs Bolt T-Shirt" to the cart
    Then the cart badge should show "3"

  Scenario: Remove item from cart
    Given I have "Sauce Labs Backpack" in my cart
    When I navigate to the cart page
    And I remove "Sauce Labs Backpack" from the cart
    Then the cart should be empty

  Scenario: Cart badge shows correct count
    When I add "Sauce Labs Backpack" to the cart
    And I add "Sauce Labs Bike Light" to the cart
    Then the cart badge should show "2"

  Scenario: Cart persists after navigation
    When I add "Sauce Labs Backpack" to the cart
    And I navigate to the cart page
    And I continue shopping
    Then the cart badge should show "1"
