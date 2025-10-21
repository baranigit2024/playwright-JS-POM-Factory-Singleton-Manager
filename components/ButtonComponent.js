//ButtonComponent.js
import { BaseComponent } from './BaseComponent.js';

export class ButtonComponent extends BaseComponent {
  constructor(page, selector) {
    super(page, selector);
  }

  async clickButton() {
    await this.click();
  }
}
