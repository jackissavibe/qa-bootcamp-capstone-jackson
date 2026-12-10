
import { test, expect } from '@playwright/test';

test('TS12 - ombine a category filter with a price range', async ({ page }) => {
  await page.goto('https://practicesoftwaretesting.com/');

  // Select the Hammer category.
  const hammerCategory = page.getByLabel('Hammer', { exact: true });
  await hammerCategory.check();

  // Locate the price slider and its handles.
  const slider = page.locator('.ngx-slider');
  const minSlider = page.locator('.ngx-slider-pointer-min');
  const maxSlider = page.locator('.ngx-slider-pointer-max');

  const sliderBox = await slider.boundingBox();
  const minBox = await minSlider.boundingBox();
  const maxBox = await maxSlider.boundingBox();

  if (!sliderBox || !minBox || !maxBox) {
    throw new Error('Could not locate the price slider or its handles.');
  }

  // Calculate the mouse position for a selected price.
  const minLimit = Number(await minSlider.getAttribute('aria-valuemin'));
  const maxLimit = Number(await minSlider.getAttribute('aria-valuemax'));

  const handleWidth = minBox.width;
  const sliderY = sliderBox.y + sliderBox.height / 2;

  const getSliderPosition = (value: number) => {
    const ratio = (value - minLimit) / (maxLimit - minLimit);

    return (
      sliderBox.x +
      handleWidth / 2 +
      ratio * (sliderBox.width - handleWidth)
    );
  };

  // Drag the minimum handle to 9.
  await page.mouse.move(
    minBox.x + minBox.width / 2,
    minBox.y + minBox.height / 2
  );

  await page.mouse.down();
  await page.mouse.move(getSliderPosition(9), sliderY, { steps: 10 });
  await page.mouse.up();

  // Drag the maximum handle to 16.
  const updatedMaxBox = await maxSlider.boundingBox();

  if (!updatedMaxBox) {
    throw new Error('Could not locate the maximum price handle.');
  }

  await page.mouse.move(
    updatedMaxBox.x + updatedMaxBox.width / 2,
    updatedMaxBox.y + updatedMaxBox.height / 2
  );

  await page.mouse.down();
  await page.mouse.move(getSliderPosition(16), sliderY, { steps: 10 });
  await page.mouse.up();

  // Verify the selected price range.
  await expect(minSlider).toHaveAttribute('aria-valuenow', '9');
  await expect(maxSlider).toHaveAttribute('aria-valuenow', '16');

  const productNames = page.locator('[data-test="product-name"]');
  const productPrices = page.locator('[data-test="product-price"]');

  // Wait until the displayed products satisfy both filters.
  await expect(productNames.first()).toBeVisible();

  await expect.poll(async () => {
    const names = await productNames.allTextContents();
    const prices = await productPrices.allTextContents();

    if (names.length === 0 || names.length !== prices.length) {
      return false;
    }

    return names.every((name, index) => {
      const price = Number(prices[index].replace('$', '').trim());

      return (
        name.toLowerCase().includes('hammer') &&
        price >= 9 &&
        price <= 16
      );
    });
  }).toBe(true);
});
