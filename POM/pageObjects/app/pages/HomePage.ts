import { BasePage } from "./@components";

export class HomePage extends BasePage {
	// locators
	newItemLink = () => this.page.locator("#side-panel a[href$='newJob']");
	createJobLink = () => this.page.locator(".empty-state-section a[href$='newJob']");
	itemName = () => this.page.locator("#projectstatus .jenkins-table__link");
	itemTableRow = () => this.page.locator("#projectstatus tr[id^='job_']");

	// actions
	async clickNewItemLink(): Promise<void> {
		await this.newItemLink().click();
	}

	async clickCreateJobLink(): Promise<void> {
		await this.createJobLink().click();
	}

	async getItemNames(): Promise<string[]> {
		await this.itemName().last().waitFor();
		return await this.itemName().allInnerTexts();
	}
}
