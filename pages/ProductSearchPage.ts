
import { Page, Locator } from '@playwright/test';

export class ProductSearchPage {
  readonly page: Page;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly productName: Locator;
  readonly noResultsMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchInput = page.locator('#search-query');
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.productName = page.locator('[data-test="product-name"]');
    this.noResultsMessage = page.getByText(
      'There are no products found.',
      { exact: true }
    );
  }

  getProductByName(productName: string) {
    return this.productName.filter({ hasText: productName });
  }

  async getProductNames() {
    return this.productName.allTextContents();
  }

  async searchProduct(searchTerm: string) {
    await this.searchInput.fill(searchTerm);
    await this.searchButton.click();
  }
}
