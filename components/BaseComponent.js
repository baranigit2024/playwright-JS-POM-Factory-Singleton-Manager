//BaseComponent.js
import { expect } from '@playwright/test';

export class BaseComponent {
  constructor(page, selector) {
    this.page = page;
    this.element = page.locator(selector);
  }

  async click() {
    await this.element.click();
  }

  async verifyText(expectedText) {
    await expect(this.element).toHaveText(expectedText);
  }

  async isVisible() {
    await expect(this.element).toBeVisible();
  }

  async getText() {
    return await this.element.textContent();
  }
}
