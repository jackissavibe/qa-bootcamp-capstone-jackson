# Release Recommendation – Toolshop Release 2.4

## Recommendation: Ship with known risks

I recommend **shipping with known risks**, provided the Product Owner explicitly accepts the documented sorting issue and the remaining untested areas before release.

The testing completed so far gives evidence that the core product search flow works and that selected price and combined-filter scenarios return expected results. However, this is not a full release sign-off. Sorting, pagination, price boundaries, additional category behaviour and performance still need more verification.

## 1. Comparison Against Release Criteria

The test plan contains 14 release criteria. Their current status, supporting evidence and remaining limitations are shown below.

| # | Release criterion | Status | Evidence and limitations |
|---|---|---|---|
| 1 | Product-name searches return correct results. | Met | **TS01 passed.** Test: [`tests/product-search.spec.ts`](../tests/product-search.spec.ts). Execution result: [GitHub Actions CI run – job 149249207576](https://github.com/jackissavibe/qa-bootcamp-capstone-jackson/actions/runs/48573939038/job/149249207576). |
| 2 | Partial and case-insensitive searches work. | Met | **TS02 and TS03 passed.** Tests: [`tests/product-search.spec.ts`](../tests/product-search.spec.ts). Execution result: [GitHub Actions CI run](https://github.com/jackissavibe/qa-bootcamp-capstone-jackson/actions/runs/48573939038/job/149249207576). |
| 3 | Empty searches restore the full catalogue. | Not tested | **TS20 was skipped.** No execution evidence is available for this criterion. |
| 4 | No-match searches display a clear message. | Met | **TS05 passed.** Test: [`tests/product-search.spec.ts`](../tests/product-search.spec.ts). Execution result: [GitHub Actions CI run](https://github.com/jackissavibe/qa-bootcamp-capstone-jackson/actions/runs/48573939038/job/149249207576). |
| 5 | Category and price filters are accurate. | Partially met | **TS06 passed** for API price filtering: [`tests/product-price-filter-api.spec.ts`](../tests/product-price-filter-api.spec.ts). **TS12 passed** for the UI category-plus-price combination: [`tests/product-combined-filter.spec.ts`](../tests/product-combined-filter.spec.ts). Both are included in the [CI run](https://github.com/jackissavibe/qa-bootcamp-capstone-jackson/actions/runs/48573939038/job/149249207576). **TS10 and TS11 were skipped**, so standalone single- and multiple-category behaviour remains unverified. |
| 6 | Combined filters apply together correctly. | Partially met | **TS12 passed** for category and price filtering together: [`tests/product-combined-filter.spec.ts`](../tests/product-combined-filter.spec.ts). See the [CI run](https://github.com/jackissavibe/qa-bootcamp-capstone-jackson/actions/runs/48573939038/job/149249207576). **TS13 was skipped**, so a combination of search, category and price where no product matches has not been verified. |
| 7 | Minimum and maximum price boundaries are inclusive. | Not tested | **TS08 and TS09 were skipped.** No execution evidence confirms whether products exactly at either boundary are included. |
| 8 | Sorting by name and price works in both directions. | Partially met | **TS18 recorded a failure in Sequence 1:** A–Z sorting was selected before searching for `pliers`, but the results were not alphabetical. Manual evidence: [`docs/evidence/Ts18 defect.png`](evidence/Ts18%20defect.png). **Sequence 2:** [`docs/evidence/Sequence 2.png`](evidence/Sequence%202.png) shows the first three visible products in alphabetical order; the fourth was not fully verified. The defect is documented in [`docs/defects.md`](defects.md). **TS14–TS17 were skipped**, so the standard name and price sort directions have not all been tested. |
| 9 | Sorting applies across all matching results, including multiple pages. | Not tested | **TS26 was skipped.** No execution evidence confirms whether sorting applies across multiple pages. |
| 10 | Pagination and filter changes do not leave users on invalid result pages. | Not tested | **TS19 was skipped.** No execution evidence confirms pagination behaviour after changing or removing filters from a later page. |
| 11 | Special characters and whitespace are handled correctly. | Not tested | **TS27 and TS28 were skipped.** No execution evidence is available for special-character searches or leading/trailing whitespace. |
| 12 | UI and API results are consistent. | Met for the tested case | **TS24 passed** for the Combination Pliers price comparison: the UI and API both returned **$14.15**. Test: [`tests/product-ui-api-comparison.spec.ts`](../tests/product-ui-api-comparison.spec.ts). Screenshot: [`docs/evidence/ts24-ui-api-comparison.png`](evidence/ts24-ui-api-comparison.png). Execution result: [GitHub Actions CI run](https://github.com/jackissavibe/qa-bootcamp-capstone-jackson/actions/runs/48573939038/job/149249207576). This does not establish consistency across every product or field. |
| 13 | Search and filtering meet the approximately two-second response-time expectation. | Not tested | **TS29 was skipped.** No timing measurements were collected to verify the response-time expectation. |
| 14 | Defects are documented with reproduction steps, expected and actual results, severity and evidence. | Partially met | The TS18 issue is recorded in [`docs/defects.md`](defects.md). Supporting screenshots: [`docs/evidence/Ts18 defect.png`](evidence/Ts18%20defect.png) and [`docs/evidence/Sequence 2.png`](evidence/Sequence%202.png). The report and screenshot files should be checked to confirm that all required defect fields and evidence are present. |

### Status summary

- **Met:** 4 criteria
- **Partially met:** 4 criteria
- **Not tested:** 6 criteria
- **Wholly not met:** 0 criteria

The zero in the final category does not mean that no failures were found. TS18 contains a failed manual observation. Criterion 8 is classified as partially met because the standard sorting directions were not tested and the observed failure concerns sorting after a new search.

## 2. Evidence Supporting the Recommendation

### Automated test execution

Seven automated scenarios passed in the recorded CI run.

| Scenario | Coverage | Test file |
|---|---|---|
| TS01 | Complete product-name search | [`tests/product-search.spec.ts`](../tests/product-search.spec.ts) |
| TS02 | Partial product-name search | [`tests/product-search.spec.ts`](../tests/product-search.spec.ts) |
| TS03 | Case-insensitive search | [`tests/product-search.spec.ts`](../tests/product-search.spec.ts) |
| TS05 | Search with no matching products | [`tests/product-search.spec.ts`](../tests/product-search.spec.ts) |
| TS06 | API price-range filtering | [`tests/product-price-filter-api.spec.ts`](../tests/product-price-filter-api.spec.ts) |
| TS12 | UI category and price filtering together | [`tests/product-combined-filter.spec.ts`](../tests/product-combined-filter.spec.ts) |
| TS24 | UI/API price comparison for Combination Pliers | [`tests/product-ui-api-comparison.spec.ts`](../tests/product-ui-api-comparison.spec.ts) |

**CI execution evidence:** [GitHub Actions – run 48573939038, job 149249207576](https://github.com/jackissavibe/qa-bootcamp-capstone-jackson/actions/runs/48573939038/job/149249207576).

The CI result supports the seven passing scenarios. It does not establish that untested scenarios work or that the suite is free from flakiness based on this single run.

### Manual testing and defect evidence

TS18 checked whether A–Z sorting remained in effect after searching for `pliers`.

- **Sequence 1:** A–Z sorting was selected before searching. After the search, the displayed products were not in alphabetical order. This sequence failed. Evidence: [`docs/evidence/Ts18 defect.png`](evidence/Ts18%20defect.png).
- **Sequence 2:** The search was performed first, followed by A–Z sorting. The first three visible products appeared in alphabetical order, but the fourth was not fully verified. Evidence: [`docs/evidence/Sequence 2.png`](evidence/Sequence%202.png).

The evidence confirms the failure in Sequence 1. It does not support claiming that both sequences failed.

The issue is documented in [`docs/defects.md`](defects.md).

For TS24, the UI/API price comparison evidence is available at [`docs/evidence/ts24-ui-api-comparison.png`](evidence/ts24-ui-api-comparison.png).

## 3. Testing Not Completed

Twenty-two scenarios were not executed. They are listed here by feature area so that the remaining work is visible.

| Area | Scenarios not tested |
|---|---|
| Search behaviour | TS04 – multiple matching products; TS20 – clearing search; TS27 – special characters; TS28 – leading and trailing spaces |
| Price filtering | TS07 – price range with no matching products; TS08 – minimum boundary; TS09 – maximum boundary |
| Category and combined filtering | TS10 – single category; TS11 – multiple categories; TS13 – three-way combination with no matches; TS21 – category followed by search; TS22 – clearing search while filters are active; TS25 – deselecting one category |
| Sorting and pagination | TS14 – name A–Z; TS15 – name Z–A; TS16 – price low to high; TS17 – price high to low; TS19 – changing filters from a later page; TS26 – sorting across multiple pages; TS30 – equal sort values |
| Availability and performance | TS23 – out-of-stock product availability; TS29 – response-time check |

These scenarios were not completed within the available testing time. They should be treated as genuine coverage gaps, particularly the remaining sorting, category, price-boundary and pagination checks.

## 4. Biggest Remaining Risks

### Sorting behaviour

The main concern is the TS18 observation. A customer may receive search results in an order that does not match the selected A–Z sort option.

The standard sorting directions have not yet been tested, and sorting across multiple pages has not been verified. The scope of the issue is therefore not fully known.

TS18 failed the expected sorting behaviour and needs correction or explicit risk acceptance.

### Category and filter behaviour

TS12 provides evidence that a category and price range can work together. However, standalone category selection, multiple-category behaviour, category deselection, and search combined with category filtering have not all been tested.

A failure in these paths could cause customers to see products that do not satisfy their selected filters.

### Remaining coverage gaps

Price boundaries, pagination, special-character handling, whitespace handling and response time have not been verified. These gaps mean the current test results cannot establish that every release criterion is satisfied.

## 5. Open Assumptions

The following assumptions in the test plan remain provisional:

- **A01:** Changing or removing a filter while on a later page resets results to page 1.
- **A02:** Individual category selections can be removed using their corresponding controls.
- **A03:** Clearing the search term leaves previously selected category and price filters applied.
- **A04:** No specific maximum search length is enforced because the Product Owner has not specified one.
- **A05:** No particular secondary ordering is required for products with equal names or prices.

These assumptions should not be presented as confirmed Product Owner requirements.

## 6. What Would Change My Recommendation?

I would be more confident in recommending release after the following work:

1.Resolve the TS18 sorting failure. The test plan identifies maintaining A–Z order after a new search as a product requirement. Correct the behaviour and retest the scenario. If the defect cannot be fixed before release, obtain and document the Product Owner's explicit acceptance of the known risk.
2. **Verify the sorting feature.** Execute TS14–TS17 and TS26 to check the standard sort directions and sorting across multiple pages. Retest TS18 and verify the complete matching result set.
3. **Complete important filter scenarios.** Execute TS08–TS13, TS21 and TS25 to cover price boundaries, category selection and combined filtering.
4. **Verify pagination and search behaviour.** Execute TS19, TS20 and TS22.
5. **Check remaining quality requirements.** Execute TS27–TS29 for special characters, whitespace and response time.
6. **Complete the defect evidence check.** Confirm that `docs/defects.md` contains the reproduction steps, expected and actual results, severity and working screenshot references.

If further testing confirms that sorting works correctly apart from the accepted TS18 behaviour, and the remaining risks are explicitly accepted by the Product Owner, I would retain the recommendation to ship with known risks.

If the sorting issue affects the normal sorting options, or additional major problems are found in filtering or pagination, I would change the recommendation to **hold the release** until those issues are addressed.

## 7. Final Decision

**Recommendation: Ship with known risks, subject to Product Owner acceptance.**

The seven passing automated tests provide useful evidence for the core search and selected filtering paths. However, six release criteria remain untested, four are only partially met, and TS18 has failed the expected A–Z sorting behaviour after a new search.

The TS18 defect remains open pending correction and retesting, or explicit Product Owner acceptance of the known risk.

This recommendation is conditional. It does not mean that all 14 release criteria have passed. The Product Owner must explicitly accept the known sorting defect and the remaining test coverage gaps before the release proceeds.