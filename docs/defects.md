# Defect Report – Toolshop Release 2.4

## Defect: Name A–Z sorting is not maintained after performing a new search

- **Where:** Toolshop product listing page – product search and sorting functionality.
- **Environment:** Windows desktop, Google Chrome, tested on 10 December 2026.
- **Application:** https://practicesoftwaretesting.com
- **Related test scenario:** TS18 – Verify sorting behaviour after performing a new search.

### Steps to reproduce

1. Open the Toolshop product listing page.
2. Select **Name (A–Z)** from the sorting dropdown.
3. Enter `pliers` into the product search field.
4. Allow the search results to update.
5. Observe the order of the displayed products.
6. Compare the displayed order with the expected alphabetical order.

### Expected result

Under the provisional expectation recorded in **Assumption A07**, the selected Name (A–Z) sorting order should remain active after performing a new search.

The matching products should be displayed in alphabetical ascending order.

For the observed products, the expected order should begin:

1. Combination Pliers
2. Long Nose Pliers
3. Pliers

**Source of expectation:** Assumption A07 in `docs/test-plan.md`.

The Product Owner confirmed that sorting must apply to all results, not only the visible page. However, the Product Owner did not explicitly confirm whether the selected sorting option must remain active after a new search. Therefore, the specific persistence expectation in this defect report remains provisional pending clarification.

### Actual result

The sorting dropdown continues to display **Name (A–Z)** after the search, but the displayed products are not arranged alphabetically.

The observed order began as follows:

1. Combination Pliers
2. Pliers
3. Long Nose Pliers

This is inconsistent with the expected alphabetical order because **Long Nose Pliers** should appear before **Pliers**.

A comparison sequence was also performed by searching for `pliers` first and then selecting **Name (A–Z)**.

The first three visible products appeared in the following order:

1. Combination Pliers
2. Long Nose Pliers
3. Pliers


### Evidence

- `docs/evidence/Ts18 defect.png` – Screenshot showing the incorrect product order after selecting Name (A–Z) and then searching for `pliers`.
- `docs/evidence/Sequence 2.png` – Screenshot showing the comparison sequence, where the search was performed before selecting Name (A–Z).

### Severity: Major

This defect is classified as **Major** because the selected sorting order is not reflected in the results after a search is performed. Although product searching still works, this sequence produces results in an unexpected order.

A workaround is available: perform the search first and then select Name (A–Z). However, this does not remove the inconsistent behaviour when the sort is selected before searching.

### Test result

**Status: Failed – Sequence 1**

TS18 failed for the sequence where Name (A–Z) was selected before searching for `pliers`. The displayed results were not arranged alphabetically.

**Comparison sequence: Partially verified**

When the search was performed before selecting Name (A–Z), the first three visible products appeared in alphabetical order. The fourth product was not verified, so the comparison sequence cannot be recorded as a fully passing test.

**Outstanding clarification:** Confirm with the Product Owner whether the selected sort order is expected to persist after a new search. If confirmed, the behaviour should be corrected and TS18 retested. If not, update Assumption A07 and the expected result accordingly.