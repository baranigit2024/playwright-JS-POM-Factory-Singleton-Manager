//DashboardPage.js
import { HeaderComponent } from '../components/HeaderComponent.js';
import { ButtonComponent } from '../components/ButtonComponent.js';

export class RecruitmentPage {
  constructor(page) {
    this.page = page;
    this.header = new HeaderComponent(page, 'h6.oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module');
    this.detailButton = new ButtonComponent(page,'button.oxd-icon-button.oxd-icon-button--danger.orangehrm-report-icon');
  }

  async navigateTo() {
    await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/recruitment/viewCandidates');
    await this.header.isVisible();
  }

  async verifyRecruitmentPageHeader() {
    await this.header.verifyHeaderText('Recruitment');
  }

   async searchCanditate(candidateName='John Doe') {
    // Wait for all visible cards to load efficiently
    await this.page.waitForSelector('div.oxd-table-card', { timeout: 5000 });

    // Filter only the relevant candidate cards by the exact vacancy name
    const cards = this.page.locator('div.oxd-table-card', { has: this.page.locator('div.oxd-table-cell.oxd-padding-cell > div[data-v-6c07a142]', { hasText: /Senior\s*QA\s*Lead/i }) });
    const count = await cards.count();
    console.log("Total cards for 'Senior QA Lead':", count);

    for (let i = 0; i < count; i++) {
      const card = cards.nth(i);

      // Candidate cell is usually a separate cell, typically indexed as the second cell; adjust the index as needed
      const candidateCell = card.locator('div.oxd-table-cell.oxd-padding-cell > div[data-v-6c07a142]').nth(1);
      const candidateText = await candidateCell.innerText();

      if (candidateText.trim() === candidateName) {
        console.log(`Found candidate '${candidateName}' in row ${i + 1}`);
        // Example: extract status from the fourth cell for clarity and maintainability
        const statusCell = card.locator('div.oxd-table-cell.oxd-padding-cell > div[data-v-6c07a142]').nth(4);
        const candidateStatus = await statusCell.innerText();
        console.log(`Row ${i + 1} Candidate status: ${candidateStatus}`);
        break; // Stop after the first match (remove break if you need all matches)
      }
    }
  }
}









































  /*



async searchCanditate(candidateName='John Doe') {
  // wait for the table/cards to load
  await this.page.waitForSelector('div.oxd-table-card', { timeout: 5000 });

  // find cards that contain the text (use card-level locator)
  const cards = this.page.locator('div.oxd-table-card', { hasText: /Senior\s*QA\s*Lead/i });
  const count = await cards.count();
  console.log("Total rows found for 'Senior QA Lead':", count);

  // iterate using the 'count' variables
  for (let i = 0; i < count; i++) {
    const card = cards.nth(i);

    // locate the candidate name cell inside the same card (adjust selector to your DOM)
    const candidateCells = card.locator('div.oxd-table-cell.oxd-padding-cell > div[data-v-6c07a142]');
    // pick the appropriate index (0 or 1) depending on DOM
    const candidateText = await candidateCells.nth(1).innerText();
    console.log(`Row ${i + 1} Candidate: ${candidateText}`);

if (candidateText.includes(candidateName)) {
      console.log(`Found candidate in row ${i + 1}`);
      // perform additional actions if needed   
        const candidatestatus = await candidateCells.nth(4).innerText();
    console.log(`Row ${i + 1} Candidate status: ${candidatestatus}`);
    break;
}
    
  }
}
}













  async searchCanditate() {
  // Locate all rows that have 'Senior QA Lead'
  //const specificRows = this.page.locator('div.oxd-table-card', { hasText: 'Senior QA Lead' });
const specificRows = this.page.locator(
  'div.oxd-table-card div.oxd-table-cell.oxd-padding-cell div',
  { hasText: /Senior QA Lead/ }
);
  const count = await specificRows.count(); // ✅ Await the promise
console.log("Total rows found for 'Senior QA Lead':", count);
    

  // Iterate through each matching row
  for (let i = 0; i < rowCount; i++) {
    const row = specificRows.nth(i);
    
    // Find candidate inside this row
    const candidateCell = row.locator('div.oxd-table-cell.oxd-padding-cell > div[data-v-6c07a142]');
    const candidateText = await candidateCell.nth(1).innerText(); // adjust the index for your target column
    
    console.log(`Row ${i + 1} Candidate: ${candidateText}`);
  }
}
}



  async clickDetailButton() {
    await this.detailButton.clickButton();
  } 

  async searchCanditate() {
     // Create a single locator for all text elements
     const specificRow = this.page.locator('div.oxd-table-card', { hasText: 'Senior QA Lead' })
      console.log("Total Candidate: "+ specificRow.count());
   const value = await specificRow.locator('div.oxd-table-cell.oxd-padding-cell > div[data-v-6c07a142]').innerText();

  console.log(`Candidate Name: ${value}`);
  }
  
}
   */