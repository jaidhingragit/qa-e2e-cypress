Feature: User Login

  Background:
    Given I navigate to the login page

  Scenario: Successful login with valid credentials
    When I login with username "standard_user" and password "secret_sauce"
    Then I should be on the inventory page

  Scenario: Login fails with wrong password
    When I login with username "wrong_user" and password "wrong_pass"
    Then I should see the login error "Username and password do not match"

  Scenario: Login fails with locked out user
    When I login with username "locked_out_user" and password "secret_sauce"
    Then I should see the login error "Sorry, this user has been locked out"

  Scenario: Login fails with empty username
    When I login with username "" and password "secret_sauce"
    Then I should see the login error "Username is required"

  Scenario: Login fails with empty password
    When I login with username "standard_user" and password ""
    Then I should see the login error "Password is required"

  Scenario: Login fails with both fields empty
    When I login with username "" and password ""
    Then I should see the login error "Username is required"

  Scenario: Error message is dismissable
    When I login with username "" and password ""
    Then I should see the login error "Username is required"
    When I click the error dismiss button
    Then the login error should not be visible

  Scenario: Successful login shows inventory page header
    When I login with username "standard_user" and password "secret_sauce"
    Then the page header should contain "Products"
