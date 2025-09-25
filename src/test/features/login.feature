Feature: Swag Labs Product Interaction

Scenario Outline: Login 
    Given I log in with "<username>" and "<password>"
    When the page title should be "Swag Labs"
    Examples:
    |username|password|
    |standard_user|secret_sauce|
    |locked_out_user|secret_sauce|
    |problem_user|secret_sauce|
   
  Scenario: Add a product to the cart and verify it
    Given I log in with "standard_user" and "secret_sauce"
    When the page title should be "Swag Labs"
    When I add the first item to the cart
    Then the "Sauce Labs Backpack" should be in the cart

  Scenario: Add the last product to the 
    Given I log in with "standard_user" and "secret_sauce"
    When the page title should be "Swag Labs"
    When I add the last item to the cart
    Then I read product description
    Then I click on add to cart

    Scenario: I click checkout button 
    Given I log in with "standard_user" and "secret_sauce"
    When the page title should be "Swag Labs"
    When I click on the last item to the cart
    Then I click on add to cart
    Then I click on shopping Cart Link
    Then I read quantity
    Then I read product description on cart page
    Then I click on checkout

    Scenario: Verify cart No click checkout button 
    Given I log in with "standard_user" and "secret_sauce"
    When the page title should be "Swag Labs"
    When I click on the last item to the cart
    Then I click on add to cart
    Then I click on shopping Cart Link
    Then I read quantity
    Then I read product description on cart page
    Then I click on checkout
    Then Verify number on cart button "1"
    Then I click on remove

    Scenario: Verify cart No click checkout button 
    Given I log in with "standard_user" and "secret_sauce"
    When the page title should be "Swag Labs"
    When I click on the last item to the cart
    Then I click on add to cart
    Then I click back to Product
    When I add the first item to the cart
    Then Verify number on cart button "2"

  Scenario: Verify checkout info 
    Given I log in with "standard_user" and "secret_sauce"
    When the page title should be "Swag Labs"
    When I click on the last item to the cart
    Then I click on add to cart
    Then I click on shopping Cart Link
    Then I click on checkout
    Then I enter checkout details and click Continue
    Then payment info is visible





