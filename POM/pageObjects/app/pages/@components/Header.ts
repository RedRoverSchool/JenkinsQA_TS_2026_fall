import { Page } from "@playwright/test";

export class Header {
	constructor(private readonly page: Page) {}

	// locators
	logoLink = () => this.page.locator(".app-jenkins-logo");
	searchActionLink = () => this.page.locator("#root-action-SearchAction");
	searchIcon = () => this.searchActionLink().locator("svg");
	manageJenkinsActionLink = () => this.page.locator("#root-action-ManageJenkinsAction");
	manageJenkinsIcon = () => this.manageJenkinsActionLink().locator("svg");
	userActionLink = () => this.page.locator("#root-action-UserAction");
	userIcon = () => this.userActionLink().locator("svg");

	// actions
	async clickLogo(): Promise<void> {
		await this.logoLink().click();
	}
	async clickSearchAction(): Promise<void> {
		await this.searchActionLink().click();
	}
	async clickManageJenkinsAction(): Promise<void> {
		await this.manageJenkinsActionLink().click();
	}
	async clickUserAction(): Promise<void> {
		await this.userActionLink().click();
	}

	async hoverSearchAction(): Promise<void> {
		await this.searchActionLink().hover();
	}
	async hoverManageJenkinsAction(): Promise<void> {
		await this.manageJenkinsActionLink().hover();
	}
	async hoverUserAction(): Promise<void> {
		await this.userActionLink().hover();
	}
}
