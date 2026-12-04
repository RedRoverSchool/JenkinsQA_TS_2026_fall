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
		await this.itemMenuExpanderArrow(itemName).click();
	}
	
	async getDropdownMenuList(): Promise<string[]> {
		await this.popupLocator().waitFor({ state: "visible"});
		return await this.contextPopupMenuItems().allInnerTexts();
	}

	async getItemNames(): Promise<string[]> {
		return await this.projectStatusItemName().allInnerTexts();
	}
}
