Feature: User Authentication

  Scenario: Login with invalid credentials
    Given the user navigates to the login page
    When the user enters invalid credentials
    Then an error message should be displayed
