@addProduct @regression
Feature: User Authentication and Shopping Cart

  Scenario: Login, add product to cart, and logout
    Given I navigate to the login page
    When I enter valid credentials
    And I click on the login button
    Then I should see the products page
    When I add a product to the cart
    Then the cart should show 1 item
    When I logout from the application
    Then I should be on the login page
