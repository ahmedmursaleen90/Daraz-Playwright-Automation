const { expect } = require('@playwright/test');

class HomePage {
  constructor(page) {
    this.page = page;
    this.searchInput = page.locator(
      'input[type="search"], input[name="q"], input[placeholder*="Search" i], input[placeholder*="search" i]'
    ).first();
    this.searchButton = page.locator(
      'button[type="submit"], button[aria-label*="search" i], .search-box__button--1oH7'
    ).first();
  }

  async open() {
    await this.page.goto('/', { waitUntil: 'domcontentloaded' });
    await this.page.waitForLoadState('domcontentloaded');
    await expect(this.page).toHaveURL(/daraz\.pk/i);
  }

  async searchFor(keyword) {
    await expect(this.searchInput).toBeVisible();
    await this.searchInput.fill(keyword);
    // Pressing Enter is generally more reliable than depending on a styled search icon.
    await this.searchInput.press('Enter');
    await this.page.waitForLoadState('domcontentloaded');
  }
}

module.exports = { HomePage };
