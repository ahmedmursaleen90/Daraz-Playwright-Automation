const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');
const { SearchResultsPage } = require('../pages/SearchResultsPage');
const { ProductPage } = require('../pages/ProductPage');

test.describe('Daraz.pk - Electronics shopping workflow', () => {
  test('search, filter, validate products and inspect product details', async ({ page }) => {
    const homePage = new HomePage(page);
    const resultsPage = new SearchResultsPage(page);
    const productPage = new ProductPage(page);

    // 1-2. Open Daraz homepage.
    await homePage.open();
    await expect(page).toHaveTitle(/daraz/i);

    // 3. Search for Electronics.
    await homePage.searchFor('electronics');
    await resultsPage.verifySearchResults('electronics');

    // 4. Apply an available brand filter.
    const selectedBrand = await resultsPage.applyFirstAvailableBrandFilter();
    console.log(`Brand filter selected: ${selectedBrand}`);

    // 5. Apply price range 500-5000 PKR.
    await resultsPage.applyPriceRange(500, 5000);

    // 6. Validate that product cards are displayed.
    const productCount = await resultsPage.getProductCount();
    console.log(`Displayed product count: ${productCount}`);
    expect(productCount).toBeGreaterThan(0);

    // 7. Open the first product and verify the details page.
    await resultsPage.openFirstProduct();
    await productPage.verifyProductDetailsLoaded();

    // 8. Check Free Shipping availability.
    const freeShippingAvailable = await productPage.checkFreeShipping();
    console.log(`Free Shipping available: ${freeShippingAvailable}`);
  });
});
