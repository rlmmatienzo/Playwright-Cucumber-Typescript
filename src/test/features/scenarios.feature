Feature: Basic functionality for WD site - Glass Lewis Technical Assessment

Background: User is on the landing page for the WD site
Given the user is on the landing page for the WD site

Scenario Outline: Verify the functionality of the Country filter
When the Country filter is available
Then the user selects "<country>" from the Country filter list on the left panel
And click on Update button for the country filter list
Then the grid displays all meetings that are associated with the country "<country>" on the page
Examples: 
|country|
|Belgium|

Scenario Outline: Verify the functionality of the search bar
When the user searches for the company "<company>" in the top right search bar
And the user clicks on the "<company>" hyperlink from the search results
Then the user lands on the vote card page containing the vote table
And "<company>" should appear in the top banner.
Examples: 
|company|
|Activision Blizzard Inc|
|Testing| #for negative test case