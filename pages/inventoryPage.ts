import { Page, expect } from '@playwright/test';

export class InventoryPage {
  constructor(private page: Page) {}

  async addFirstTwoProducts() {
    const addButtons = this.page.locator('.inventory_item button:has-text("Add to cart")');
    await addButtons.nth(0).click();
    await addButtons.nth(1).click();
  }

  async removeOneProduct() {
    await this.page.locator('button:has-text("Remove")').first().click();
  }

  async verifyCartCount(count: string) {
    await expect(this.page.locator('.shopping_cart_badge')).toHaveText(count);
  }

  async goToCart() {
    await this.page.locator('.shopping_cart_link').click();
  }
}