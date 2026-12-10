import { BasePage } from "./@components";

export class HomePage extends BasePage {
	// locators
	newItemLink = () => this.page.locator("#side-panel a[href$='newJob']");
	createJobLink = () => this.page.locator(".empty-state-section a[href$='newJob']");
	projectStatusItemName = () => this.page.locator("#projectstatus .jenkins-table__link");
	itemName = () => this.page.locator("#projectstatus .jenkins-table__link");
	itemLinkWithName = (itemName: string) =>
		this.page.locator(`#job_${itemName.replaceAll(" ", "%20")} .jenkins-table__link`);
	itemLinkChevronButton = (itemName: string) => this.itemLinkWithName(itemName).locator("button");
	itemMenuItems = () => this.page.locator("div[id^='tippy-'] .jenkins-dropdown");
	itemMenuItemsOptions = () => this.itemMenuItems().locator("a, button");

	// actions
	async clickNewItemLink(): Promise<void> {
		await this.newItemLink().click();
	}

	async clickCreateJobLink(): Promise<void> {
		await this.createJobLink().click();
	}

	async clickOnItemTypeWithName(itemName: string): Promise<void> {
		await this.itemLinkWithName(itemName).click();
	}

	async getItemNames(): Promise<string[]> {
		return await this.projectStatusItemName().allInnerTexts();
	}

	async getItemMenuItems(itemName: string): Promise<string[]> {
		await this.itemLinkWithName(itemName).hover();
		await this.itemLinkChevronButton(itemName).click();
		await this.itemMenuItems().first().waitFor({ state: "visible" });

		return (await this.itemMenuItemsOptions().allInnerTexts()).map((item) => item.trim());
	}
}
