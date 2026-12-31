const { expect } = require('@playwright/test');

class ProductPage {
  constructor(page) {
    this.page = page;
    this.freeShippingText = page.getByText(/free shipping/i).first();
  }

  async verifyProductDetailsLoaded() {
    await expect(this.page).toHaveURL(/daraz\.pk/i);
    await expect(this.page.locator('h1').first()).toBeVisible();
  }

  async checkFreeShipping() {
    // Free shipping depends on the selected product, seller, and delivery location.
    const available = await this.freeShippingText.isVisible().catch(() => false);
    if (available) {
      await expect(this.freeShippingText).toBeVisible();
      console.log('Free Shipping is available for the selected product.');
    } else {
      console.log('Free Shipping label is not displayed for the selected product.');
    }
    return available;
  }
}

module.exports = { ProductPage };
