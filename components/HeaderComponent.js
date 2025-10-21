//HeaderComponent.js
import { BaseComponent } from './BaseComponent.js';

export class HeaderComponent extends BaseComponent {
 // constructor(page, selector = 'h6') {
      constructor(page, selector) {
    super(page, selector);
  }

  async verifyHeaderText(expectedText) {
    await this.verifyText(expectedText);
  }
}
