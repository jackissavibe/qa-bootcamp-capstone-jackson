# Defect Report – Toolshop Release 2.4

## Defect: Name A–Z sorting is not maintained after performing a new search

- **Where:** Toolshop product listing page – product search and sorting functionality.
- **Environment:** Windows desktop, Google Chrome, tested on 10 December 2026. Site: https://practicesoftwaretesting.com
- **Related test scenario:** TS18 – Verify that sorting is applied correctly when a new search is performed.

### Steps to repeat

1. Open the Toolshop product listing page.
2. Select **Name (A–Z)** from the sorting dropdown.
3. Enter `pliers` into the product search field.
4. Allow the search results to update.
5. Observe the order of the displayed products.
6. Compare the displayed order with the alphabetical order expected from the selected sorting option.

### Expected result

After selecting **Name (A–Z)** and searching for `pliers`, the application should display all matching products in alphabetical ascending order.

The expected order should be based on the product names, with **Long Nose Pliers** appearing before **Pliers**.

**Source of expectation:** The Toolshop Release 2.4 Product Owner requirement states that sorting must apply to all results. This means that performing a new search should not leave the resulting products in an order that contradicts the selected sorting option.

### Actual result

The sorting dropdown continues to display **Name (A–Z)** after the search, but the product results are not arranged alphabetically.

The observed order began as follows:

1. Combination Pliers
2. Pliers
3. Long Nose Pliers

This is incorrect because **Long Nose Pliers** should appear before **Pliers** in ascending alphabetical order.

I also tested the reverse sequence by searching for `pliers` first and then selecting **Name (A–Z)**. In that sequence, the visible products appeared in the following order:

1. Combination Pliers
2. Long Nose Pliers
3. Pliers

This comparison indicates that sorting works when applied after searching, but the selected sorting order is not correctly maintained when a new search is performed after sorting.


### Evidence

### Evidence

- `docs/evidence/Ts18 defect.png` – Screenshot showing the incorrect product order after selecting Name (A–Z) and then searching for `pliers`.
- `docs/evidence/Sequence 2.png` – Screenshot showing the comparison sequence, where the search was performed before selecting Name (A–Z).

### Severity: Medium

This defect is classified as **Medium** because the product search functionality still returns matching products, and users can still view and select products. However, the application does not consistently apply the selected sorting order.

This can make it harder for customers to browse products in their preferred order and reduces confidence in the sorting functionality.

### Test result

**Status: Failed**

TS18 failed for the sequence where Name (A–Z) was selected before searching for `pliers`. The sorting order was not maintained after the new search.

The comparison sequence passed for the three visible products, although the fourth product was not verified.