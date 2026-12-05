import { BasePage } from "../@components";

export class StatusPage extends BasePage {
		
	configureButton = () => this.page.locator('#side-panel a[href$="/configure"]');

	async clickConfigureButton(): Promise<void> {
		await this.configureButton().click();
	}
}
