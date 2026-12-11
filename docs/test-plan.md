# Toolshop Release 2.4 – Test Plan

## 1. Scope

This test plan covers the Release 2.4 product discovery features:

- Searching products by name.
- Partial, case-insensitive search.
- Handling empty searches, no matches, whitespace and special characters.
- Filtering products by category.
- Filtering products by inclusive price ranges.
- Combining search, category and price filters.
- Sorting products by name and price, in ascending and descending order.
- Checking sorting across multiple pages.
- Checking pagination behaviour when filters change.
- Comparing relevant UI results with API results.
- Checking basic response time under normal conditions.

The objective is to verify that customers can find, filter and compare products accurately and efficiently.

## 2. Exclusions

The following areas are outside the scope of this release test plan:

- CO₂ rating sorting, because the Product Owner did not provide expected behaviour.
- Formal load, stress and endurance testing. Only basic response-time checks are included.
- Exhaustive testing of every possible combination of search terms, categories and price ranges.
- Mobile-specific and accessibility testing, as these requirements have not been defined.
- Enforcing a maximum search-term length, because no maximum has been specified by the Product Owner.

## 3. Assumptions

The following points have not been explicitly confirmed by the Product Owner and will be treated as provisional assumptions:

| ID | Assumption | Reason |
|---|---|---|
| A01 | Changing or removing a filter while on a later page resets the results to page 1. | The Product Owner did not specify how pagination should behave after a filter change. This will be checked in TS19. |
| A02 | Individual category selections can be removed using their corresponding controls. | Based on the available filtering interface; no separate Clear All requirement was provided. This will be checked in TS25. |
| A03 | Clearing the search term leaves previously selected category and price filters applied. | The Product Owner confirmed that filters can be combined but did not specify whether selected filters remain active after clearing search. This will be checked in TS22. |
| A04 | No specific maximum search length is enforced for this test plan. | The Product Owner did not specify a maximum search length. Long-input testing will focus on robustness rather than a defined limit. |
| A05 | Products with equal names or equal prices do not need a particular secondary ordering unless one is specified by the application. | The Product Owner left the tie-breaking decision to the tester's judgement. TS30 will record the observed ordering without treating one particular order as a confirmed requirement. |

## 4. Risks

| Risk | Potential impact | Mitigation |
|---|---|---|
| Search does not return all matching products. | Customers may be unable to find products. | Test full-name, partial and case-insensitive searches. |
| Special characters cause search errors. | The product listing may become unusable or return incorrect results. | Test special characters and verify that the page remains functional. |
| Price boundaries are handled incorrectly. | Products at the minimum or maximum price may be excluded incorrectly. | Test minimum and maximum boundary values separately. |
| Combined filters do not work together correctly. | Customers may see products that do not meet all selected criteria. | Test search, category and price filters together. |
| Sorting is incorrect or applies only to visible products. | Customers may compare products in the wrong order. | Check ascending and descending sorting and verify sorting across multiple pages. |
| Sorting is not maintained after a new search. | Users may receive matching products in an unexpected order. | Verify sorting after performing a new search in TS18. |
| Category selections are not removed correctly. | Customers may be unable to adjust their product results as intended. | Test selecting multiple categories and removing an individual selection. |
| Clearing search removes other selected filters unexpectedly. | Customers may lose their intended filtering criteria. | Test clearing search while category and price filters are active. |
| Pagination does not update correctly after filter changes. | Customers may see empty or irrelevant result pages. | Test changing filters while viewing a later page. |
| No-results searches display a blank or unclear page. | Customers may not understand why no products are displayed. | Verify that a clear no-results message is displayed. |
| Out-of-stock products are handled incorrectly. | Customers may receive misleading product availability information. | Check product availability labels in the results. |
| UI and API return inconsistent results. | Customers may see different product information depending on the interface used. | Compare matching UI and API results. |
| Search or filtering takes too long. | Customers may experience delays when finding products. | Check response time under normal conditions against the approximately two-second expectation. |

## 5. Test Scenarios

| ID | Test scenario | Expected result / verification | Source | Execution status |
|---|---|---|---|---|
| TS01 | Search using a complete product name. | The matching product is displayed. | Product requirement | Automated – Passed |
| TS02 | Search using part of a product name. | Products containing the search term anywhere in their names are displayed. | Product Owner | Automated – Passed |
| TS03 | Search using different letter casing. | Matching products are returned regardless of letter casing. | Product Owner | Automated – Passed |
| TS04 | Search using a term that matches multiple products. | All matching products are displayed. | Product requirement | Skipped |
| TS05 | Search using a term with no matches. | A clear no-results message is displayed; the page is not blank. | Product Owner | Automated – Passed |
| TS06 | Apply a valid minimum and maximum price range. | Only products within the selected price range are displayed. | Product requirement | Automated – Passed |
| TS07 | Apply a price range with no matching products. | A clear no-results message is displayed. | Product requirement | Skipped |
| TS08 | Search for products at the minimum price boundary. | Products priced exactly at the minimum are included. | Product Owner | Skipped |
| TS09 | Search for products at the maximum price boundary. | Products priced exactly at the maximum are included. | Product Owner | Skipped |
| TS10 | Select one product category. | Only products belonging to the selected category are displayed. | Product requirement | Skipped |
| TS11 | Select multiple product categories. | Products belonging to the selected categories are displayed. | Planned behaviour to verify | Skipped |
| TS12 | Combine a category filter with a price range. | Only products matching both conditions are displayed. | Product Owner | Automated – Passed |
| TS13 | Combine search, category and price filters where no product matches all conditions. | A clear no-results message is displayed. | Product Owner | Skipped |
| TS14 | Sort products by name in ascending order (A–Z). | Products are displayed alphabetically by name. | Product requirement | Skipped |
| TS15 | Sort products by name in descending order (Z–A). | Products are displayed in reverse alphabetical order. | Product requirement | Skipped |
| TS16 | Sort products by price in ascending order. | Products are displayed from lowest to highest price. | Product requirement | Skipped |
| TS17 | Sort products by price in descending order. | Products are displayed from highest to lowest price. | Product requirement | Skipped |
| TS18 | Select A–Z sorting, then search for `pliers`. | Matching products remain alphabetically ordered after the search. | Product requirement | Manual – Failed |
| TS19 | Navigate to a later results page, then change or remove a filter. | Verify whether the results reset to page 1. | Assumption A01 | Skipped |
| TS20 | Clear the search term. | The full product catalogue is displayed when no other filters are active. | Product Owner | Skipped |
| TS21 | Select a category, then perform a product search. | Results satisfy both the selected category and the search term. | Product Owner | Skipped |
| TS22 | Clear the search term while a category and/or price filter is active. | Verify whether the previously selected filters remain applied. | Assumption A03 | Skipped |
| TS23 | Search for or locate an out-of-stock product. | The product's availability status is displayed accurately. | Product validation | Skipped |
| TS24 | Compare matching product results between the UI and API. | The UI and API display the same price for Combination Pliers. | UI/API validation | Automated – Passed |
| TS25 | Select multiple categories, then deselect one category. | The deselected category is removed while the remaining category selection continues to apply. | Assumption A02 | Skipped |
| TS26 | Apply sorting when results span multiple pages. | Sorting applies to all matching results, not only the products on the visible page. | Product Owner | Skipped |
| TS27 | Search using special characters. | Special characters are treated as plain text and do not break the page. | Product Owner | Skipped |
| TS28 | Search using leading and trailing spaces around a product name. | Spaces at the beginning and end of the search term are ignored. | Product Owner | Skipped |
| TS29 | Measure search and filtering response time under normal conditions. | Search and filtering complete in approximately two seconds or less under normal conditions. | Product Owner | Skipped |
| TS30 | Sort products where two or more products have equal names or prices. | Record the ordering of products with equal sort values. No particular secondary ordering is required by the current Product Owner clarification. | Assumption A05 | Skipped |

## 6. Test Data and Environment

### Test environment

- Application: Toolshop Release 2.4.
- UI: Toolshop product listing and product discovery interface.
- API: Toolshop products API.
- Browser: Desktop browser.
- Network: Normal internet connection.
- Test approach: Automated Playwright UI/API tests and manual UI testing.

### Test data

The following data will be used to exercise the product discovery features:

| Data | Purpose |
|---|---|
| Complete product names | Verify exact product-name searches. |
| Partial product names, such as `pliers` | Verify partial matching. |
| Different letter casing, such as `COMBInation Pliers` | Verify case-insensitive searching. |
| Search terms with no matches, such as `xyz` | Verify no-results handling. |
| Products with known prices | Verify price filtering and sorting. |
| Minimum and maximum price values | Verify inclusive price boundaries. |
| Multiple product categories | Verify individual and combined category filtering. |
| Special characters | Verify search robustness. |
| Product names with leading and trailing spaces in the search term | Verify whitespace handling. |
| Products with equal names or prices, where available | Verify and record tie-breaking behaviour. |
| Out-of-stock products | Verify availability information. |

Product IDs and result counts will be taken from the application or API during execution rather than hard-coded into the test plan.

## 7. Release Criteria

The release will be considered ready for recommendation when:

- Product-name searches return the correct matching results.
- Partial and case-insensitive searches work as expected.
- Empty searches restore the full catalogue when no other filters are active.
- Searches with no matches display a clear message.
- Category and price filters return accurate results.
- Combined filters apply together correctly.
- Minimum and maximum price boundaries are inclusive.
- Sorting by name and price works in both directions.
- Sorting applies across all matching results, including multiple pages.
- Pagination and filter changes do not leave users on invalid result pages.
- Special characters and whitespace are handled without breaking the page.
- UI and API results are consistent for the tested cases.
- Search and filtering meet the approximately two-second response-time expectation under normal conditions.
- Any defects found are documented with reproduction steps, expected and actual results, severity and supporting evidence.

Any unresolved behaviour or failed requirement must be documented and considered when making the final release recommendation.