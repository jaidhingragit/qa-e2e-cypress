Feature: Product Sorting

  Background:
    Given I am logged in as a standard user

  Scenario Outline: Sort products by <sort option>
    When I sort the product list by "<sort value>"
    Then the first product name should be "<first product>"
    And the first product price should be "<first price>"

    Examples:
      | sort option        | sort value | first product                     | first price |
      | Name A to Z        | az         | Sauce Labs Backpack               | $29.99      |
      | Name Z to A        | za         | Test.allTheThings() T-Shirt (Red) | $15.99      |
      | Price low to high  | lohi       | Sauce Labs Onesie                 | $7.99       |
      | Price high to low  | hilo       | Sauce Labs Fleece Jacket          | $49.99      |
