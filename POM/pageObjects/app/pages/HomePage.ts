import { BasePage } from "./@components";

export class HomePage extends BasePage {
	// locators
	newItemLink = () => this.page.locator("#side-panel a[href$='newJob']");
	createJobLink = () => this.page.locator(".empty-state-section a[href$='newJob']");
	itemName = () => this.page.locator("#projectstatus .jenkins-table__link");
	itemTableRow = () => this.page.locator("#projectstatus tr[id^='job_']");
	itemDropdownButton = () => this.itemName().locator("button");
	itemDropdown = () => this.page.locator(".jenkins-dropdown:visible");
	configureDropdownOption = () => this.itemDropdown().getByRole("link", { name: "Configure", exact: true });

	// actions
	async clickNewItemLink(): Promise<void> {
		await this.newItemLink().click();
	}

	async clickCreateJobLink(): Promise<void> {
		await this.createJobLink().click();
	}

	async hoverItem(): Promise<void> {
		await this.itemName().hover();
	}

	async clickItemDropdownButton(): Promise<void> {
		await this.itemDropdownButton().click();
	}

	async clickConfigureDropdownOption(): Promise<void> {
		await this.configureDropdownOption().click();
	}

	async getItemNames(): Promise<string[]> {
		await this.itemName().last().waitFor();
		return await this.itemName().allInnerTexts();
	}
}
