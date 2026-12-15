import { BasePage } from "../app/pages/@components";


export class HomePage extends BasePage {
	// locators
	newItemLink = () => this.page.locator("#side-panel a[href$='newJob']");
	createJobLink = () => this.page.locator(".empty-state-section a[href$='newJob']");	
	itemName = () => this.page.locator("#projectstatus .jenkins-table__link");
	private itemWithName = (itemName: string) => this.itemName().filter({hasText:itemName});
	itemMenuExpanderArrow = (itemName: string) => 
		this.itemWithName(itemName).locator("button");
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
		await this.itemWithName(itemName).click();
	}

	async hoverOnItemWithName(itemName: string): Promise<void> {
		await this.itemWithName(itemName).hover();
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
