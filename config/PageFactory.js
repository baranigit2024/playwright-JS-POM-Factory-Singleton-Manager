//PageFactory.js
import {DashboardPage} from '../pages/DashboardPage.js';
import {InfoPage} from '../pages/InfoPage.js';
import {RecruitmentPage} from '../pages/RecruitmentPage.js';


export class PageFactory {
  static create(page, type) {
    switch (type) {
      case 'dashboard': return new DashboardPage(page);
      case 'info': return new InfoPage(page);
       case 'recruit': return new RecruitmentPage(page);
      default: throw new Error('Unknown page type');
    }
  }
}
