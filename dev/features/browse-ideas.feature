# Filename: browse-ideas.feature
# Version: 0.1.0
# User browses halfbakery ideas on the home screen

Feature: Browse ideas
  As a visitor to MyHalfbakery
  I want to see half-baked ideas from the halfbakery archive
  So that I can discover and read creative ideas

  Background:
    Given the MyHalfbakery web app is open in a browser

  Scenario: Home screen shows ideas grouped by category
    Given ideas have been loaded from the Internet Archive
    When I view the home screen
    Then I see at least one category section
    And each category section shows up to 3 recent ideas
    And each idea shows its title and a short description

  Scenario: No ideas available yet
    Given no ideas have been loaded from the Internet Archive
    When I view the home screen
    Then I see a message indicating that no ideas are available yet
    And I do not see any idea cards

  Scenario: Browse all ideas
    Given ideas have been loaded from the Internet Archive
    When I tap the Browse tab
    Then I see a list of all ideas
    And I can filter ideas by category

  Scenario: Open an idea
    Given ideas have been loaded from the Internet Archive
    And I can see an idea titled "Self-chilling coffee cup"
    When I tap on that idea
    Then I see the full idea detail page
    And the detail page shows the title, description, and full details
