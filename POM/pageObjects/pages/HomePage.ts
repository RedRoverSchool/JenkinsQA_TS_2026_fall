import { BasePage } from "./@components";

export class HomePage extends BasePage {
	// locators
	newItemLink = () => this.page.locator("#side-panel a[href$='newJob']");
	createJobLink = () => this.page.locator(".empty-state-section a[href$='newJob']");
	projectStatusItemName = () => this.page.locator("#projectstatus .jenkins-table__link");
	itemLinkWithName = (itemName: string) =>
		this.page.locator(`#job_${itemName.replaceAll(" ", "%20")} .jenkins-table__link`);
	itemMenuExpanderArrow = (itemName: string) => 
		this.itemLinkWithName(itemName).locator("button");
	itemName = () => this.page.locator("#projectstatus .jenkins-table__link");
	popupLocator = () => this.page.locator("div[id^='tippy-'] .jenkins-dropdown");
	contextPopupMenuItems = () => this.popupLocator().locator("a, button");
	itemTableRow = () => this.page.locator("#projectstatus tr[id^='job_']");

	// actions
	async clickNewItemLink(): Promise<void> {
		await this.newItemLink().click();
	}

	async clickCreateJobLink(): Promise<void> {
		await this.createJobLink().click();
	}

	async clickOnItemWithName(itemName: string): Promise<void> {
		await this.itemLinkWithName(itemName).click();
	}

	async hoverOnItemWithName(itemName: string): Promise<void> {
		await this.itemLinkWithName(itemName).hover();
	}

	async expandItemDropdownMenu(itemName: string): Promise<void> {
		await this.hoverOnItemWithName(itemName);
		await this.itemMenuExpanderArrow(itemName).click();
	}
	
	async getDropdownMenuList(itemName: string): Promise<string[]> {
		await this.expandItemDropdownMenu(itemName);
		await this.popupLocator().waitFor({ state: "visible"});
		return await this.contextPopupMenuItems().allInnerTexts();
	}

	async getItemNames(): Promise<string[]> {
		await this.itemName().last().waitFor();
		return await this.itemName().allInnerTexts();
	}
}
