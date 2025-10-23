Feature: Tour Booking and Management

  Scenario: Book a tour as a guest
    Given the user is on the home page
    When the user selects a tour and proceeds to book
    Then the booking should be successful

  Scenario: Add a new tour
    Given the admin is on the tour creation page
    When the admin enters tour details
    Then the tour should be added successfully

  Scenario: View all bookings
    Given the admin is on the bookings page
    When the admin views all bookings
    Then a list of all bookings should be displayed

  Scenario: View all tickets
    Given the admin is on the tickets page
    When the admin views all tickets
    Then a list of all tickets should be displayed
