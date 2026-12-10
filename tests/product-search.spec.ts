
import { test, expect } from '@playwright/test';
import { ProductSearchPage } from '../pages/ProductSearchPage';

const searchScenarios = [
  {
    id: 'TS01',
    description: 'Search using a complete product name',
    searchTerm: 'Combination Pliers',
    expectedProduct: 'Combination Pliers',
  },
  {
    id: 'TS02',
    description: 'Search using part of a product name',
    searchTerm: 'combi',
    expectedProduct: 'Combination Pliers',
  },
  {
    id: 'TS03',
    description: 'Search using different letter casing',
    searchTerm: 'COMBINATION PLIERS',
    expectedProduct: 'Combination Pliers',
  },
];

for (const scenario of searchScenarios) {
  test(`${scenario.id} - ${scenario.description}`, async ({ page }) => {
    const productSearchPage = new ProductSearchPage(page);

    await page.goto('https://practicesoftwaretesting.com/');

    await productSearchPage.searchProduct(scenario.searchTerm);

    // Wait until the search results contain exactly one product.
    await expect(productSearchPage.productName).toHaveCount(1);

    const productNames = await productSearchPage.getProductNames();

    // Verify the exact expected product.
    expect(productNames[0].trim()).toBe(scenario.expectedProduct);
  });
}

test('TS05 - Search using a term that matches no products', async ({ page }) => {
  const productSearchPage = new ProductSearchPage(page);

  await page.goto('https://practicesoftwaretesting.com/');

  await productSearchPage.searchProduct('xyz');

  await expect(productSearchPage.noResultsMessage).toBeVisible();
  await expect(productSearchPage.productName).toHaveCount(0);
});
