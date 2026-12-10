
import { test, expect } from '@playwright/test';

type Product = {
  name: string;
  price: number;
};

type ProductsResponse = {
  data: Product[];
  current_page: number;
  last_page: number;
  total: number;
};

test('TS06 - Apply a valid minimum and maximum price range.', async ({ request }) => {
  const minPrice = 10;
  const maxPrice = 30;

  const endpoint = 'https://api.practicesoftwaretesting.com/products';

  const params = {
    between: `price,${minPrice},${maxPrice}`,
  };

  // Request the first page of filtered products.
  const firstResponse = await request.get(endpoint, { params });

  expect(firstResponse.status()).toBe(200);

  const firstPage = (await firstResponse.json()) as ProductsResponse;

  // Confirm that the API returned products.
  expect(firstPage.data.length).toBeGreaterThan(0);

  // Store the products from the first page.
  const allProducts: Product[] = [...firstPage.data];

  // Request and collect the remaining pages.
  for (let page = 2; page <= firstPage.last_page; page++) {
    const pageResponse = await request.get(endpoint, {
      params: { ...params, page },
    });

    expect(pageResponse.status()).toBe(200);

    const pageBody = (await pageResponse.json()) as ProductsResponse;

    allProducts.push(...pageBody.data);
  }

  // Confirm that all matching products were collected.
  expect(allProducts).toHaveLength(firstPage.total);

  // Verify that every product is within the selected price range.
  for (const product of allProducts) {
    expect(product.price).toBeGreaterThanOrEqual(minPrice);
    expect(product.price).toBeLessThanOrEqual(maxPrice);
  }
});
