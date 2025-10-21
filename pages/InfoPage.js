//InfoPage.js
import { HeaderComponent } from '../components/HeaderComponent.js';
import { ButtonComponent } from '../components/ButtonComponent.js';

export class InfoPage {
  constructor(page) {
    this.page = page;
    this.header = new HeaderComponent(page, 'h6.oxd-topbar-header-breadcrumb-module');
    this.editButton = new ButtonComponent( page,'button.oxd-button.oxd-button--medium.oxd-button--secondary.orangehrm-left-space' );
  }

  async navigateTo() {
    await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewPersonalDetails/empNumber/7');
    await this.header.isVisible();
  }

  async verifyInfoHeader() {
    //await this.header.first.verifyHeaderText('PIM');
    await this.header.verifyHeaderText('PIM');
  }

  async clickEditButton() {
    await this.editButton.clickButton();
  }
}

