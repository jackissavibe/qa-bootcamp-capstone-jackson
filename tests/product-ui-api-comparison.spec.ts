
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

test('TS24 - compare matching product results between the UI and API', async ({ request }) => {
  const productName = 'Combination Pliers';
  const uiPrice = 14.15;

  const endpoint = 'https://api.practicesoftwaretesting.com/products';

  // Request the first page of products.
  const firstResponse = await request.get(endpoint);

  expect(firstResponse.status()).toBe(200);

  const firstPage = (await firstResponse.json()) as ProductsResponse;

  const allProducts: Product[] = [...firstPage.data];

  // Collect products from the remaining pages.
  for (let page = 2; page <= firstPage.last_page; page++) {
    const pageResponse = await request.get(endpoint, {
      params: { page },
    });

    expect(pageResponse.status()).toBe(200);

    const pageBody = (await pageResponse.json()) as ProductsResponse;

    allProducts.push(...pageBody.data);
  }

  // Find the product in the API response.
  const apiProduct = allProducts.find(
    product => product.name === productName
  );

  expect(apiProduct).toBeDefined();

  // Compare the API price with the price observed on the UI.
  expect(apiProduct!.price).toBe(uiPrice);
});
