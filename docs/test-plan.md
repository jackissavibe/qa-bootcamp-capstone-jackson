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

## 3. Assumptions

The following assumptions have not been explicitly confirmed by the Product Owner. They will be used as provisional expectations during testing and reviewed if the Product Owner provides further clarification.

| ID | Assumption | Reason |
|---|---|---|
| A01 | Changing or removing a filter while viewing a later results page resets the results to page 1. | The Product Owner did not specify how pagination should behave after a filter change. This will be checked in TS19. |
| A02 | Individual category selections can be removed using their corresponding controls. | The Product Owner did not explicitly specify whether individual category selections can be deselected. This will be checked in TS25. |
| A03 | Clearing the search term leaves previously selected category and price filters applied. | The Product Owner confirmed that search, category and price filters can be combined but did not specify whether the selected filters remain active after clearing the search term. This will be checked in TS22. |
| A04 | No specific maximum search length is defined as a requirement for this release. | The Product Owner did not decide whether a maximum search length should be enforced. Long search inputs will be assessed for robustness rather than against a defined maximum. |
| A05 | Products with equal prices do not require a particular secondary ordering. Their observed order will be recorded without treating one specific ordering as incorrect. | The Product Owner did not specify how products with equal prices should be ordered and asked the tester to use judgement. This will be checked in TS30. |
| A06 | When multiple categories are selected, products belonging to at least one selected category are displayed (OR logic). | The Product Owner confirmed category filtering but did not explicitly define how multiple category selections interact. This will be checked in TS11. |
| A07 | The selected sort order remains active after performing a new product search. | The Product Owner confirmed that sorting applies to all results but did not explicitly specify whether the selected sort order persists after a new search. This will be checked in TS18. |
| A08 | The product ID, name and price displayed in the UI should match the corresponding API values for the same product. | This is an additional QA consistency check rather than an explicitly confirmed Product Owner requirement. This will be checked in TS24. |

These assumptions are provisional and must not be treated as confirmed Product Owner requirements. Any clarification received from the Product Owner should be reflected in the test plan.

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
| TS01 | Search using a complete product name. | The matching product is displayed. | PO Requirements | Automated – Passed |
| TS02 | Search using part of a product name. | Products containing the search term anywhere in their names are displayed. | PO Requirements | Automated – Passed |
| TS03 | Search using different letter casing. | Matching products are returned regardless of letter casing. | PO Requirements | Automated – Passed |
| TS04 | Search using a term that matches multiple products. | All products matching the search term are displayed. | PO Requirements | Skipped |
| TS05 | Search using a term with no matches. | A clear no-results message is displayed; the page is not blank. | PO Requirements | Automated – Passed |
| TS06 | Apply a valid minimum and maximum price range through the API. | Only products within the requested price range are returned by the API. | API Documentation | Automated – Passed |
| TS07 | Apply a price range with no matching products. | A clear no-results message is displayed. | PO Requirements | Skipped |
| TS08 | Search for products at the minimum price boundary. | Products priced exactly at the minimum are included. | PO Requirements | Skipped |
| TS09 | Search for products at the maximum price boundary. | Products priced exactly at the maximum are included. | PO Requirements | Skipped |
| TS10 | Select one product category. | Only products belonging to the selected category are displayed. | PO Requirements | Skipped |
| TS11 | Select multiple product categories. | Products belonging to at least one selected category are displayed; products outside the selected categories are excluded. | Assumption (A06) | Skipped |
| TS12 | Combine a category filter with a price range. | Only products matching both the selected category and price range are displayed. | PO Requirements | Automated – Passed |
| TS13 | Combine search, category and price filters where no product matches all conditions. | A clear no-results message is displayed. | PO Requirements | Skipped |
| TS14 | Sort products by name in ascending order (A–Z). | Products are displayed alphabetically by name. | PO Requirements | Skipped |
| TS15 | Sort products by name in descending order (Z–A). | Products are displayed in reverse alphabetical order. | PO Requirements | Skipped |
| TS16 | Sort products by price in ascending order. | Products are displayed from lowest to highest price. | PO Requirements | Skipped |
| TS17 | Sort products by price in descending order. | Products are displayed from highest to lowest price. | PO Requirements | Skipped |
| TS18 | Select A–Z sorting, then search for `pliers`. | Under assumption A07, matching products should remain alphabetically ordered after a new search when Name (A–Z) is selected. | Assumption (A07) | Manual – Failed |
| TS19 | Navigate to a later results page, then change or remove a filter. | Verify whether the results reset to page 1. | Assumption (A01) | Skipped |
| TS20 | Clear the search term. | The full product catalogue is displayed when no other filters are active. | PO Requirements | Skipped |
| TS21 | Select a category, then perform a product search. | Results satisfy both the selected category and the search term. | PO Requirements | Skipped |
| TS22 | Clear the search term while a category and/or price filter is active. | Verify whether the previously selected filters remain applied. | Assumption (A03) | Skipped |
| TS23 | Search for or locate an out-of-stock product and compare its availability status with the API response. | The UI availability status agrees with the API's `in_stock` value for that product. | API Documentation | Skipped |
| TS24 | Compare the displayed price of Combination Pliers in the UI with its price returned by the products API. | The UI and API display the same price for Combination Pliers. | Assumption (A08) | Automated – Passed |
| TS25 | Select multiple categories, then deselect one category. | The deselected category is removed while the remaining category selection continues to apply. | Assumption (A02) | Skipped |
| TS26 | Apply sorting when results span multiple pages. | Sorting applies to all matching results, not only the products on the visible page. | PO Requirements | Skipped |
| TS27 | Search using special characters. | Special characters are treated as plain text and do not break the page. | PO Requirements | Skipped |
| TS28 | Search using leading and trailing spaces around a product name. | Spaces at the beginning and end of the search term are ignored. | PO Requirements | Skipped |
| TS29 | Measure search and filtering response time under normal conditions. | Search and filtering complete in approximately two seconds or less under normal conditions. | PO Requirements | Skipped |
| TS30 | Sort products where two or more products have equal names or prices. | Record the ordering of products with equal sort values. No particular secondary ordering is required. | Assumption (A05) | Skipped |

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