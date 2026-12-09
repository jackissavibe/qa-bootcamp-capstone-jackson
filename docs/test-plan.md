# Toolshop – Product Feature Test Plan

## 1. Scope – What I Will Test

| Area | What I will test | Reason for including it |
|---|---|---|
| Product search | Search using full and partial product names, including mixed uppercase and lowercase letters. | Incorrect search results could prevent shoppers from finding products. |
| Empty search | Clear the search field and verify that the product listing is restored. Also submit an empty search and observe the behaviour. | Shoppers should receive predictable behaviour when clearing or submitting an empty search. |
| No-match search | Search for a term that does not match any product and verify the no-results message. | Shoppers should receive clear feedback when no matching products exist. |
| Category filters | Select multiple categories and verify that products from all selected categories appear. | Incorrect filtering could hide relevant products or display irrelevant ones. |
| Category filters during search | Select a category, perform a search and verify whether the selected category remains applied. | Shoppers may lose their selected browsing criteria unexpectedly. |
| Price filtering | Apply different price ranges and verify that displayed product prices fall within the selected range. | Incorrect price filtering could mislead shoppers about affordability. |
| Sorting | Test A–Z, Z–A, Price Low–High and Price High–Low. Verify the resulting order before and after performing a search. | Incorrect or inconsistent sorting could affect product discovery and purchasing decisions. |
| Combined filters | Apply category and price filters together. Verify that products belong to at least one selected category and fall within the selected price range. | Incorrect filter combinations could produce irrelevant results. |
| Pagination | Navigate to a later page, change or remove a filter, and verify that the listing returns to page 1 and displays the correct products. | Incorrect pagination could make shoppers think products are unavailable. |
| Clearing search with filters | Select a category and price range, enter a search term, clear the search field and verify whether the previously selected filters remain applied. | This checks whether shoppers unexpectedly lose their selected browsing criteria. |
| Product availability | Verify that known out-of-stock products are clearly identified in search results. | Shoppers should be able to distinguish unavailable products from available ones. |
| UI and API consistency | Compare equivalent UI and API search results using product IDs, names and prices. | Inconsistent results could indicate problems between the frontend and backend. |

## 2. Exclusions – What I Will Not Test

| Area excluded | Reason for exclusion |
|---|---|
| Special characters and unusual whitespace in search | Lower priority than basic search functionality and no-match behaviour. Limited testing time will be used on more important scenarios. |
| CO₂ rating sorting | The visible products during exploration all had the same B rating, so the sorting order could not be verified. I will prioritise name and price sorting. |
| Performance and load testing | Functional correctness is the priority. Measuring response times under different loads is outside the available testing time. |
| Exhaustive testing of every product and filter combination | The number of possible combinations would make testing too time-consuming. I will use representative combinations instead. |

## 3. Assumptions – What I Will Work With Until the Product Owner Responds

| Unclear point | Assumption I will use |
|---|---|
| Pagination after changing filters | I assume the listing should return to page 1 after a filter is changed or removed. |
| Price range boundaries | I assume the minimum and maximum prices are inclusive. |
| Clearing filters | I assume deselecting individual checkboxes is the intended way to clear filters because there is no separate Clear All control. |
| Combining category and price filters | I assume a product must belong to at least one selected category AND fall within the selected price range. |
| Clearing the search field | I assume previously selected category and price filters should remain applied when the search term is cleared. |
| Category filters during search | I assume the selected category filter should remain applied when a search is performed. |
| Sorting after search | I assume the selected sorting order should be retained when a search is performed. |

### Result Accuracy Criteria

I will consider results accurate when:

- Products satisfy the active search and filter conditions.
- Products are displayed in the selected sorting order.
- Products belong to at least one selected category when multiple categories are selected.
- Products fall within the selected price range.
- UI search results agree with the equivalent API response in product IDs, names and prices.

**Note:** These assumptions are not confirmed requirements. I will compare them with the Product Owner's answers and update the test plan where necessary.

## 4. Risks – Product Feature Risk Assessment

| Risk | Likelihood | Impact | Why | Test idea |
|---|---|---|---|---|
| Products are displayed outside the selected price range. | Medium | High | Shoppers may see products that exceed their budgets or miss affordable products, resulting in lost sales and reduced trust. | Apply different price ranges and verify that every displayed product falls within the selected range, including products at the minimum and maximum boundaries. |
| Search returns incomplete or irrelevant products. | Medium | High | Shoppers may fail to find available products, resulting in missed purchases and lost revenue. | Search using full names, partial names, mixed letter casing and terms that return multiple or zero results. Verify the matching products and result count. |
| Multiple filters produce incorrect results. | Medium | High | Shoppers may see irrelevant products or miss products that satisfy their selected criteria. | Select multiple categories and a price range. Verify that products belong to at least one selected category and satisfy the selected price range. |
| Price sorting displays products in the wrong order. | Medium | High | Shoppers may struggle to identify the cheapest products and make informed purchasing decisions. | Test Price Low–High and Price High–Low independently and after applying a filter. Verify the displayed price order. |
| The website displays different results from the API. | Low | High | Inconsistent product information may mislead shoppers and reduce confidence in the website. | Compare equivalent UI and API search or filter results using product IDs, names and prices. |
| Sort order is not consistently preserved after performing a search. | Confirmed (observed) | Medium | Shoppers may expect search results to retain their selected sorting order. Inconsistent behaviour may make products harder to browse and reduce trust. | Apply Price Low–High, then search for different terms (e.g. `saw` and `claw hammer`). Repeat with Price High–Low. Verify whether the selected sorting order is consistently retained. |
| Product name sorting displays products in the wrong order. | Medium | Medium | Shoppers may struggle to browse products alphabetically and locate specific items. | Test A–Z and Z–A with and without active category filters. Verify that the displayed product names are in the correct order. |
| Search or filter operations display a broken or misleading empty state. | Medium | Medium | Shoppers may think the website is broken or that products are unavailable when the results are simply empty. | Search for a nonexistent product and apply a filter combination that returns no products. Verify the correct empty-state message appears. Also verify the behaviour when submitting an empty search. |
| Changing filters while on a later page produces an incorrect listing. | Medium | Medium | Shoppers may encounter empty or incorrect results and assume products are unavailable. | Navigate to a later page, change or remove a filter, and verify that the listing returns to page 1 and displays the correct products. |
| Performing a search clears previously selected category filters. | Medium | Medium | Shoppers may lose their selected category criteria and receive results outside their intended browsing category. | Select a category, perform a search and verify whether the category selection remains applied. |
| Clearing the search box removes previously selected filters. | Medium | Medium | Shoppers may lose their browsing criteria and have to repeat their filtering steps. | Select a category and price range, enter a search term, clear the search box without submitting another search, and verify whether the filters remain applied. |
| Out-of-stock products are not clearly identified in search results. | Medium | Medium | Shoppers may attempt to purchase or expect availability of items that are actually out of stock if availability information is unclear. | Search or filter to include a known out-of-stock product (e.g. Long Nose Pliers) and verify that its unavailable status is clearly displayed. |
| Product search and filtering take too long to respond. | Medium | Medium | Slow responses may frustrate shoppers and cause them to leave before finding products. | During functional testing, note any search or filter response that feels noticeably slow or unresponsive. Flag it for follow-up rather than measuring against a formal target, since performance testing is excluded from this cycle. |


## 5. Scenarios

### Product search

| ID | Scenario | Steps | Expected result | Source of expected result | Type | Automate? |
|---|---|---|---|---|---|---|
| TS01 | Search using a full product name. | 1. Identify an available product in the catalogue. 2. Enter its full name in the search field. 3. Submit the search. | The matching product is returned. The displayed results satisfy the search term. | Product Owner's brief – shoppers can search for a product by name. | UI | Yes |
| TS02 | Search using a partial product name. | 1. Identify an available product. 2. Enter part of its name in the search field. 3. Submit the search. | Products whose names match the partial search term are returned. | Assumption – partial product-name matching is supported. | UI | Yes |
| TS03 | Search using different letter casing. | 1. Identify an available product. 2. Enter its name using a different combination of uppercase and lowercase letters. 3. Submit the search. | The same matching product is returned regardless of letter casing. | Assumption – product-name search is case-insensitive. | UI | Yes |
| TS04 | Search using a term that matches multiple products. | 1. Identify a search term that matches more than one product name. 2. Enter the term in the search field. 3. Submit the search. | All products matching the search term are returned, without unrelated products. | Assumption – search returns all products whose names match the search term. | UI | Yes |
| TS05 | Search using a term that matches no products. | 1. Enter a search term that does not match any product name. 2. Submit the search. | No unrelated products are returned, and the shopper receives a clear indication that no matching products were found. | Product Owner's brief – search results should be accurate and easy to understand. | UI | Yes |


### Price filtering

| ID | Scenario | Steps | Expected result | Source of expected result | Type | Automate? |
|---|---|---|---|---|---|---|
| TS06 | Filter products using a valid price range. | 1. Identify a price range containing products. 2. Apply the minimum and maximum prices. 3. View the results. | All displayed products have prices within the selected range. | Product Owner's brief – shoppers can narrow results by price range. | UI | Yes |
| TS07 | Filter products using a price range that contains no products. | 1. Select a price range outside the prices of the available products. 2. Apply the filter. | No products outside the selected range are displayed, and the empty state is understandable. | Product Owner's brief – results should be accurate and easy to understand. | UI | Yes |
| TS08 | Verify the minimum price boundary. | 1. Identify a product whose price equals the selected minimum. 2. Apply a range using that price as its minimum. 3. Check whether the product appears. | A product priced exactly at the minimum boundary is included. | Assumption – price range minimum is inclusive. | UI | Yes |
| TS09 | Verify the maximum price boundary. | 1. Identify a product whose price equals the selected maximum. 2. Apply a range using that price as its maximum. 3. Check whether the product appears. | A product priced exactly at the maximum boundary is included. | Assumption – price range maximum is inclusive. | UI | Yes |

### Category and combined filtering

| ID | Scenario | Steps | Expected result | Source of expected result | Type | Automate? |
|---|---|---|---|---|---|---|
| TS10 | Filter products by a single category. | 1. Select a category that contains products. 2. View the results. | Only products belonging to the selected category are displayed. | Product Owner's brief – shoppers can narrow results by category. | UI | Yes |
| TS11 | Filter products by multiple categories. | 1. Select two or more categories containing products. 2. View the results. | Products belonging to the selected categories are displayed. | Assumption – selecting multiple categories uses OR logic. | UI | Yes |
| TS12 | Combine category and price filters. | 1. Select a category. 2. Apply a price range. 3. View the results. | Every displayed product belongs to the selected category and falls within the selected price range. | Product Owner's brief – shoppers can narrow results by category and price range. | UI | Yes |
| TS13 | Apply a category and price combination that returns no products. | 1. Select a category. 2. Apply a price range that contains no products in that category. 3. View the results. | No products outside the selected criteria are displayed, and the empty state is understandable. | Product Owner's brief – results should be accurate and easy to understand. | UI | Yes |


### Sorting

| ID | Scenario | Steps | Expected result | Source of expected result | Type | Automate? |
|---|---|---|---|---|---|---|
| TS14 | Sort products by name A–Z. | 1. Open the product listing. 2. Select A–Z sorting. 3. Review the displayed product names. | Products are displayed in alphabetical order, from A to Z. | Product Owner's brief – shoppers can sort results by name. Assumption – A–Z is the expected ascending order. | UI | Yes |
| TS15 | Sort products by name Z–A. | 1. Open the product listing. 2. Select Z–A sorting. 3. Review the displayed product names. | Products are displayed in reverse alphabetical order, from Z to A. | Product Owner's brief – shoppers can sort results by name. Assumption – Z–A is the expected descending order. | UI | Yes |
| TS16 | Sort products by price Low–High. | 1. Open the product listing. 2. Select Price Low–High sorting. 3. Review the displayed product prices. | Products are displayed in ascending price order, from lowest to highest. | Product Owner's brief – shoppers can sort results by price. Assumption – Low–High means ascending price order. | UI | Yes |
| TS17 | Sort products by price High–Low. | 1. Open the product listing. 2. Select Price High–Low sorting. 3. Review the displayed product prices. | Products are displayed in descending price order, from highest to lowest. | Product Owner's brief – shoppers can sort results by price. Assumption – High–Low means descending price order. | UI | Yes |
| TS18 | Verify that price sorting is retained after searching. | 1. Select Price Low–High sorting. 2. Search for a term that returns multiple products. 3. Review the resulting product prices. 4. Repeat using Price High–Low. | Search results retain the selected price sorting order. | Assumption – selected sorting order should be retained after a search. | UI | Yes |


### Pagination

| ID | Scenario | Steps | Expected result | Source of expected result | Type | Automate? |
|---|---|---|---|---|---|---|
| TS19 | Change a filter while viewing a later page. | 1. Navigate to a later results page. 2. Change or remove an active filter. 3. Review the page number and displayed products. | The listing returns to page 1 and displays products matching the updated filter criteria. | Assumption – changing or removing a filter should reset pagination to page 1. | UI | Yes |

### Empty search and filter behaviour

| ID | Scenario | Steps | Expected result | Source of expected result | Type | Automate? |
|---|---|---|---|---|---|---|
| TS20 | Submit an empty search. | 1. Clear the search field. 2. Submit the search. 3. Observe the product listing. | The application handles the empty search without displaying misleading results or an error. | Assumption – submitting an empty search should leave or restore the general product listing. | UI | Yes |
| TS21 | Verify category filters after performing a search. | 1. Select a category. 2. Enter a search term. 3. Submit the search. 4. Review the selected category and results. | The selected category remains applied, and displayed products satisfy both the search and category criteria. | Assumption – category filters should remain applied when a search is performed. | UI | Yes |
| TS22 | Verify filters after clearing a search. | 1. Select a category and price range. 2. Enter and submit a search term. 3. Clear the search field. 4. Review the selected filters and results. | The previously selected category and price filters remain applied after the search is cleared. | Assumption – clearing the search field should preserve previously selected filters. | UI | Yes |

### Product availability

| ID | Scenario | Steps | Expected result | Source of expected result | Type | Automate? |
|---|---|---|---|---|---|---|
| TS23 | Verify that out-of-stock products are clearly identified. | 1. Identify an out-of-stock product in the current catalogue. 2. Search for that product. 3. Inspect its availability information in the results. | The product's unavailable status is clearly communicated to shoppers. | Assumption – product availability should be clearly indicated to shoppers. | UI | Yes |

### UI and API consistency

| ID | Scenario | Steps | Expected result | Source of expected result | Type | Automate? |
|---|---|---|---|---|---|---|
| TS24 | Compare product search results between the UI and API. | 1. Identify a search term that returns products. 2. Search for that term in the UI. 3. Send the equivalent request to the documented API search endpoint. 4. Compare the returned product IDs, names and prices. | The UI and API return equivalent matching products with consistent IDs, names and prices. | Product Owner's brief – results should be accurate. API documentation – documented product search endpoint and response. Assumption – equivalent UI and API searches should return consistent product data. | UI and API | Yes |

TS25 – Deselect an individual category
| ID | Scenario | Steps | Expected result | Source of expected result | UI or API | Automate? |
|---|---|---|---|---|---|---|
| TS25 | Deselect one category while multiple categories are selected | 1. Select two categories. 2. Deselect one selected category. 3. Check the displayed products. | Products belonging to the remaining selected category are displayed. Products belonging only to the deselected category are removed. | Assumption – deselecting a category removes only that category's filter while preserving the other selected categories. | UI | Yes |


| ID | Scenario | Steps | Expected result | Source of expected result | UI or API | Automate? |
|---|---|---|---|---|---|---|
| TS26 | Verify sort order across pagination | 1. Select a sort order, such as Price Low–High. 2. Navigate to page 2. 3. Inspect the product order. | Products on page 2 continue in the selected sort order. | Assumption – the selected sort order applies across all result pages. | UI | Yes |

6. Test Data and Environment
Test environment
Component	Environment
Application under test	Live Toolshop UI – https://practicesoftwaretesting.com/
API	https://api.practicesoftwaretesting.com
API documentation	https://api.practicesoftwaretesting.com/api/documentation
Testing approach	Manual exploratory testing and automated UI/API testing using TypeScript and Playwright

Test data
Data required	Purpose
Existing product names	Full-name, partial-name and case-insensitive search
Search term matching multiple products	Verify multiple search results
Search term matching no products	Verify no-results behaviour
Existing product categories	Single and multiple category filtering
Products from different categories	Verify category selection and deselection
Price ranges containing products	Verify price filtering and combined filters
Price ranges containing no products	Verify empty results
Products at price boundaries, if available	Verify minimum and maximum price inclusivity
Products with different prices and names	Verify sorting
Products available on multiple pages	Verify pagination and sorting
An out-of-stock product, if available	Verify availability information


7. Release Criteria
Ship
Recommend release when:
- All critical search, category filtering, price filtering and sorting scenarios pass.
- Products displayed match the active search and filter criteria.
- Price sorting and name sorting produce the expected order.
- UI search results agree with the equivalent API search results.
- No unresolved Blocker or Major defects affect core product discovery.
- Automated UI and API tests pass.
Hold
Recommend holding the release if:
- Search fails to return valid matching products.
- Products outside the selected price range are displayed.
- Category or combined filters return incorrect products.
- Sorting produces materially incorrect results.
- UI and API search results show significant inconsistencies.
- A reproducible defect prevents shoppers from finding or narrowing down products.
- Any unresolved Blocker defect affects core functionality.
Ship with known risks
A conditional recommendation may be made when:
- Remaining defects are Minor or Nitpick.
- Known issues have been documented with evidence.
- There are reasonable workarounds where necessary.
- The Product Owner accepts the remaining risks.
- No unresolved defect prevents the core product discovery workflow.
Testing limitation
Testing is performed against the live Toolshop application because a separate release candidate is unavailable. The release recommendation therefore assumes that the release being assessed matches the tested live application. If this cannot be confirmed, the recommendation must remain conditional.