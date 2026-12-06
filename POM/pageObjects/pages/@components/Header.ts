import { Page } from "@playwright/test";

export class Header<HomePage> {
	constructor(private readonly page: Page, private readonly goHome: () => HomePage) { }

	// locators
	logoLink = () => this.page.locator(".app-jenkins-logo");
	searchActionLink = () => this.page.locator("#root-action-SearchAction");
	manageJenkinsActionLink = () => this.page.locator("#root-action-ManageJenkinsAction");
	userActionLink = () => this.page.locator("#root-action-UserAction");

	// actions
	async clickLogo(): Promise<HomePage> {
		await this.logoLink().click();
		return this.goHome();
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

	// icons locator
	searchIcon = () => this.searchActionLink().locator("svg");
	manageJenkinsIcon = () => this.manageJenkinsActionLink().locator("svg");
	userIcon = () => this.userActionLink().locator("svg");

	// hover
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
