## Prerequisites

Install these before you start:

- [Node.js](https://nodejs.org/) (the current LTS version)
- [Git](https://git-scm.com/)
- [VS Code](https://code.visualstudio.com/)

## Setup

Run these steps in order from a terminal.

1. Clone the repo and open the folder:

   ```bash
   git clone <repo-url>
   cd qa-bootcamp-week2-starter
   ```

2. Install the dependencies:

   ```bash
   npm install
   ```

3. Install the Chromium browser for Playwright:

   ```bash
   npx playwright install chromium
   ```

4. Copy `.env.example` to `.env`:

   ```bash
   cp .env.example .env
   ```

   `.env` already contains the Toolshop website URL (`TOOLSHOP_URL`) and the Toolshop API URL (`TOOLSHOP_API_URL`). Only change them if your trainer gives you different URLs.

5. Check that your setup works:

   ```bash
   npm run check
   ```

   This sends a GET request to the Toolshop API's `/products` endpoint (no login needed). If everything is set up correctly, it prints your Node version, the HTTP status (200), the number of products, and a last line that says `PASS`.

> **Warning:** never commit `.env`. It is where your own settings and, later in the course, your secrets (keys, tokens, passwords) live. It is listed in `.gitignore` so Git ignores it. Do not remove it from there.

## Folders

| Folder     | What it is for |
|------------|----------------|
| `tests/`   | Your Playwright tests. It is empty for now; you will add tests during the week. |
| `scripts/` | Helper scripts. `check.ts` checks your setup and is run by `npm run check`. |

## Scripts

- `npm run check`: checks your `.env` and that you can reach the Toolshop API.
- `npm test`: runs the Playwright tests in `tests/`.


# Toolshop Release 2.4 QA Capstone

## Project Overview

This project tests the Toolshop Release 2.4 product discovery features using Playwright, TypeScript and the Toolshop API.

The testing focuses on product search, price filtering, combined filtering and consistency between the UI and API.

## Setup and Running Tests

Run these three commands from the project root:

```bash
npm install
npx playwright install chromium
npx playwright test
```

## Automated Test Coverage

I automated seven scenarios from my test design notes:

| Test ID | Scenario | Testing approach | Result |
|---|---|---|---|
| TS01 | Search using a complete product name | UI | Passed |
| TS02 | Search using a partial product name | UI | Passed |
| TS03 | Search using different letter casing | UI | Passed |
| TS05 | Search using a term with no matches | UI | Passed |
| TS06 | Apply a valid minimum and maximum price range | API | Passed |
| TS12 | Combine a category filter with a price range | UI | Passed |
| TS24 | Compare the UI and API price for Combination Pliers | UI/API | Passed |

Search and price filtering are the two actions a customer completes before they can see any product at all, so a defect in either one would block every other scenario in this project from being reached in realistic use. That is why they came first. TS12 was included because combined filters are usually built as separate conditions joined together behind the scenes, and a dropped or wrongly joined condition would silently return products that fail one of the two selected filters, a bug that single filter tests alone cannot catch. TS24 compares the same product's price between the UI and the API, which catches a defect that neither layer can reveal on its own: the two returning different data for an identical request.

## Scenarios Not Completed

I did not automate or execute the remaining 22 scenarios within the available time. I chose to complete and verify the higher priority scenarios in depth rather than spread the available time thinly across all 30.

| Test IDs | Reason not completed |
|---|---|
| TS04 | Tests a search term matching multiple products. This is an edge of the same search path already proven by TS01, TS02, TS03 and TS05, not a new feature area, so it carried less risk than the untested areas below. |
| TS07 | Tests an invalid price range, for example a minimum higher than the maximum. TS06 already proves the valid range behaviour works, so this checks the application's error handling rather than its core filtering logic. |
| TS08 to TS09 | Test the minimum and maximum price boundaries. A range filter is often built with a strict less than or greater than comparison instead of less than or equal to, which would silently drop a product priced at exactly the limit. This is a real risk, but it was ranked behind the combined filtering and sorting defect, which affect more of the product listing at once. |
| TS10 to TS11 | Test selecting one category and selecting multiple categories at once. A bug here would hide products a customer wants or show products from a category they did not select, which is a visibility defect rather than an ordering one, so it was placed after the higher impact search and combined filter checks. |
| TS13 | Tests search, category and price filtering combined with no matching result. This extends the combined filtering already covered by TS12 to a negative case, so it carried less urgency than confirming the positive combined filter path first. |
| TS14 to TS17 | Test sorting in ascending and descending order on their own. These were deprioritised in favour of investigating the TS18 defect found during exploratory testing, where sorting is lost after a new search. Confirming a real defect took priority over scenarios that had not yet shown a problem. |
| TS19 | Tests pagination behaviour after changing or removing a filter. If filter state is lost on navigation, a customer who filtered down and moved to another page would have to redo their search from scratch, but this depends on filtering already being correct, so it was sequenced after the filtering scenarios above. |
| TS20 to TS22 | Test clearing a search and how the product list behaves around selected filters. If clearing a search does not reset the underlying query, the customer sees a partial catalogue while believing they are viewing everything. This was not reached in the time available. |
| TS23 | Tests whether displayed stock or availability matches the backend's actual count. A mismatch could show a sold out product as available or the reverse, but this depends on a separate stock field rather than the search and filter logic this capstone focused on. |
| TS25 | Tests deselecting a single category. This is a smaller variation of the category filtering already described for TS10 and TS11 and was not reached in the time available. |
| TS26 | Tests that sorting stays correct across multiple pages, not just on the first page. A sort that looks correct on page one can still be wrong once pagination is applied before or after the sort. This is a real risk but was ranked behind confirming the TS18 defect on a single page first. |
| TS27 to TS28 | Test special characters and whitespace in the search field. These check robustness against unusual input rather than the core search and filter paths this capstone prioritised, and an unescaped character could break a query instead of returning a normal no results response. |
| TS29 to TS30 | Test response time and sorting stability when two products tie on the sort key. Both are secondary quality checks rather than correctness checks, and neither blocks a customer from completing a search, so they were ranked last. |

These scenarios are not considered passed or failed. They remain untested and are documented as skipped in `docs/test-plan.md`.

## Manual Testing and Known Defect

**TS18: Sorting is not maintained after a new search**

- Testing approach: Manual.
- Result: Failed.
- Steps: Select Name (A to Z), then search for `pliers`.
- Expected result: Matching products remain in alphabetical order.
- Actual result: Matching products are not displayed in alphabetical order.

This defect was found through exploratory testing rather than a scripted test case, which is why TS14 to TS17 and TS26 were deprioritised in favour of documenting it with reproduction steps and evidence. The defect, reproduction steps and supporting screenshots are documented in `docs/defects.md`.

TS18 is a manual failure, not an automated expected failure test.

## Test Results Summary

- Automated scenarios: 7 passed.
- Manual scenarios: 1 failed (TS18).
- Skipped scenarios: 22.
- Unfinished automated tests: None.

## Next Testing Priorities

If more testing time is available, I would prioritise, in this order:

1. TS10 and TS11, individual and multiple category filtering, because they control whether products are visible at all.
2. TS13, combined search, category and price filtering with no matching result, to extend the combined filtering already proven by TS12.
3. TS19, TS22 and TS25, pagination and filter selection behaviour, since losing this state directly disrupts a customer's shopping flow.
4. TS26, sorting across multiple pages, and TS14 to TS17, sorting in both directions, now that TS18 has confirmed sorting is a genuine risk area.
5. The remaining boundary, input robustness and secondary scenarios.

The remaining scenarios should be completed before making a final release recommendation.