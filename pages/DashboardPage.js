//DashboardPage.js
import { HeaderComponent } from '../components/HeaderComponent.js';
import { ButtonComponent } from '../components/ButtonComponent.js';

export class DashboardPage {
  constructor(page) {
    this.page = page;
    this.header = new HeaderComponent(page, 'h6');
    this.detailButton = new ButtonComponent(page,'button.oxd-icon-button.oxd-icon-button--danger.orangehrm-report-icon');
  }

  async navigateTo() {
    await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
    await this.header.isVisible();
  }

  async verifyDashboardHeader() {
    await this.header.verifyHeaderText('Dashboard');
  }

  async clickDetailButton() {
    await this.detailButton.clickButton();
  }
}
