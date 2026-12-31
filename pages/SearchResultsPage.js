const { expect } = require('@playwright/test');

class SearchResultsPage {
  constructor(page) {
    this.page = page;
    this.productCards = page.locator(
      '[data-qa-locator="product-item"], .Bm3ON, .gridItem--Yd0sa, div[class*="gridItem"]'
    );
    this.priceInputs = page.locator('input[placeholder*="Min" i], input[placeholder*="min" i], input[placeholder*="Max" i], input[placeholder*="max" i]');
  }

  async verifySearchResults(keyword) {
    await expect(this.page).toHaveURL(/(catalog|search|q=)/i);
    await expect(this.page.getByText(new RegExp(keyword, 'i')).first()).toBeVisible();
  }

  async applyFirstAvailableBrandFilter() {
    // Daraz may change its filter markup. Try common checkbox/radio controls first.
    const brandHeading = this.page.getByText(/^Brand$/i).first();
    if (await brandHeading.count()) {
      await brandHeading.scrollIntoViewIfNeeded();
    }

    const candidates = this.page.locator(
      'input[type="checkbox"], input[type="radio"], [role="checkbox"], [class*="checkbox" i]'
    );
    const count = await candidates.count();

    for (let i = 0; i < count; i++) {
      const item = candidates.nth(i);
      if (!(await item.isVisible().catch(() => false))) continue;

      const label = await item.getAttribute('aria-label');
      const value = await item.getAttribute('value');
      const parentText = (await item.locator('xpath=..').innerText().catch(() => '')).trim();

      // Prefer a visible brand option, avoiding unrelated filters such as location or rating.
      const description = `${label || ''} ${value || ''} ${parentText}`.toLowerCase();
      if (description && !/location|rating|seller|service|shipping|color|condition/.test(description)) {
        await item.click({ force: true }).catch(async () => {
          await item.locator('xpath=..').click({ force: true });
        });
        await this.page.waitForLoadState('domcontentloaded').catch(() => {});
        return description || 'First available filter option';
      }
    }

    // Text-based fallback: select the first visible option under a Brand section.
    const brandText = this.page.getByText(/^Brand$/i).first();
    if (await brandText.count()) {
      const section = brandText.locator('xpath=ancestor::*[self::div or self::section][1]');
      const option = section.locator('label, [role="checkbox"], li').first();
      if (await option.count() && await option.isVisible().catch(() => false)) {
        const chosen = (await option.innerText().catch(() => 'Brand option')).trim();
        await option.click();
        return chosen;
      }
    }

    throw new Error('Could not locate a selectable brand filter. Daraz may have changed its filter layout; inspect the page and update this locator.');
  }

  async applyPriceRange(minimum, maximum) {
    // Use placeholder-based inputs when available, otherwise search numeric inputs in filter area.
    const minInput = this.page.locator(
      'input[placeholder*="Min" i], input[placeholder*="min" i], input[aria-label*="min" i]'
    ).first();
    const maxInput = this.page.locator(
      'input[placeholder*="Max" i], input[placeholder*="max" i], input[aria-label*="max" i]'
    ).first();

    if (await minInput.count() && await maxInput.count()) {
      await minInput.fill(String(minimum));
      await maxInput.fill(String(maximum));
      await maxInput.press('Enter');
      await maxInput.blur();
      await this.page.waitForLoadState('domcontentloaded').catch(() => {});
      return;
    }

    // Fallback: identify two visible numeric inputs.
    const numericInputs = this.page.locator('input[inputmode="numeric"], input[type="number"]');
    const visible = [];
    for (let i = 0; i < await numericInputs.count(); i++) {
      if (await numericInputs.nth(i).isVisible().catch(() => false)) visible.push(numericInputs.nth(i));
    }
    if (visible.length >= 2) {
      await visible[0].fill(String(minimum));
      await visible[1].fill(String(maximum));
      await visible[1].press('Enter');
      await visible[1].blur();
      await this.page.waitForLoadState('domcontentloaded').catch(() => {});
      return;
    }

    throw new Error('Price range inputs were not found. Inspect Daraz price filter markup and adjust selectors.');
  }

  async getProductCount() {
    // Prefer Daraz product-card selectors; fall back to product links on the result page.
    let count = await this.productCards.count();
    if (count === 0) {
      count = await this.page.locator('a[href*="/products/"], a[href*=".html"]').count();
    }
    return count;
  }

  async openFirstProduct() {
    const productLink = this.page.locator(
      '[data-qa-locator="product-item"] a[href], .gridItem--Yd0sa a[href], div[class*="gridItem"] a[href], a[href*="/products/"], a[href*=".html"]'
    ).filter({ visible: true }).first();

    await expect(productLink).toBeVisible();
    await productLink.click();
    await this.page.waitForLoadState('domcontentloaded');
  }
}

module.exports = { SearchResultsPage };
