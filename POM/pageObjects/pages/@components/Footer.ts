import { Page } from "@playwright/test";

export class Footer {
	constructor(private readonly page: Page) {}

	jenkinsVersionButton = () => this.page.locator("button.jenkins_ver");
	jenkinsVersionPopup = () => this.page.locator("div[id^='tippy-']");
	aboutLink = () => this.jenkinsVersionPopup().getByRole("link", { name: "About Jenkins" }); 

	async clickJenkinsVersionButton(): Promise<this> {
		await this.jenkinsVersionButton().click();
		await this.jenkinsVersionPopup().waitFor({ state: "visible" });
		return this;
	}
	
	async clickAboutLink(): Promise<void> {
		await this.aboutLink().click();
	}
}
